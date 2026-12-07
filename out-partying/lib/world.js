/* lib/world.js — the 3D film: direction A "Zadnji u radnji" (the ovako shop after closing), rendered from film time only.
   renderAt(t) is a pure function of t (config cues via timing.js). No clocks, no unseeded randomness. HyperFrames seeks it
   via "hf-seek". Pieces: lib/kit.js (the ovako-zaradjujes-b world.js renderer + post pass, person rig + IK, rounded iPhone,
   Mirza's phone hand generalised as makeFaceHold).
     b0/b1  the wide hook (front three-quarter from his left), three breath heaves on triplet 1
     b2     one eased orbit round his right side to over his shoulder, flowing into a push to 1.10×, then a creep to 1.15×
     b3–b5  his thumb taps the captured Raspored screen on the huss onsets; the light steps cold → gold per landing
   The DOM layer (caption, the brand close) is lib/film.js. */
import * as K from "./kit.js";
const { THREE, scene, camera, renderer, post, W, H, V, UP, M, mesh, boxMM, canvasTex, rng, clamp, lerp, sm, person, apply,
  makePhone, makeFaceHold, capsule, PT, PH_D, hemi, key, sconceL, sconceR, faceLight, phoneLight, goldFill, winLight, allLightsOff,
  rt, postScene, postCam, proj } = K;
const Z = window.Z, T = Z.T, c = T.cues, FPS = 30;

let resolveReady;
window.__hf = window.__hf || {};
window.__hf.buildReady = window.__hf.buildReady || {};
window.__hf.buildReady["op-world"] = new Promise((r) => (resolveReady = r));
try { await Promise.all(['700 30px "Plus Jakarta Sans"', '600 15px "Inter"', '700 15px "Inter"', '400 15px "Inter"'].map((f) => document.fonts.load(f, "ŠšĆćŽžčđ"))); } catch (e) { /* fallback */ }

const seg = (t, a, b) => clamp((t - a) / (b - a));
const eio = (p) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2; };
const eo = (p) => 1 - (1 - clamp(p)) ** 3;
const sio = (p) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(p));

/* ================= the shop (direction A's set, verbatim but for the armrests) ================= */
const checker = canvasTex(512, 512, (g, w, h) => { const n = 4, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? "#1c1c1e" : "#d8d2c2"; g.fillRect(i * s, j * s, s, s); } });
checker.wrapS = checker.wrapT = THREE.RepeatWrapping; checker.repeat.set(6, 6);
const floor = mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshStandardMaterial({ map: checker, roughness: 0.55 }), null, 0, 0, 1, false); floor.rotation.x = -Math.PI / 2;
const wallM = M(0x34373d), wainM = M(0x515151), trimM = M(0xd9d2c2), woodM = M(0x6b4a33);
boxMM(-3, 0, -1.75, 3, 3, -1.6, wallM, null, false); boxMM(-3, 0, -1.6, 3, 0.95, -1.56, wainM, null, false); boxMM(-3, 0.95, -1.6, 3, 0.99, -1.54, trimM, null, false);
boxMM(-2.3, 0, -1.75, -2.15, 3, 4, wallM, null, false); boxMM(2.15, 0, -1.75, 2.3, 3, 4, wallM, null, false); boxMM(-3, 2.95, -1.75, 3, 3.05, 4, M(0x26282c), null, false);
const mirTex = canvasTex(256, 384, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#2a3550"); gr.addColorStop(0.5, "#1a2236"); gr.addColorStop(1, "#2c3448"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
mesh(new THREE.PlaneGeometry(1.0, 1.2), new THREE.MeshStandardMaterial({ map: mirTex, roughness: 0.7 }), null, 0, 1.75, -1.595, false);
boxMM(-0.55, 1.1, -1.6, 0.55, 1.15, -1.56, trimM); boxMM(-0.55, 2.35, -1.6, 0.55, 2.4, -1.56, trimM); boxMM(-0.55, 1.1, -1.6, -0.5, 2.4, -1.56, trimM); boxMM(0.5, 1.1, -1.6, 0.55, 2.4, -1.56, trimM);
boxMM(-0.75, 0.86, -1.6, 0.75, 0.92, -1.2, woodM); boxMM(-0.72, 0, -1.58, 0.72, 0.86, -1.24, M(0x2a2420));
mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.16, 8), M(0x3f7a8a), null, -0.4, 1.0, -1.4);
const shadeM = new THREE.MeshBasicMaterial({ color: 0xc8823e, side: THREE.DoubleSide }), bulbM = new THREE.MeshBasicMaterial({ color: 0xb07840 }), offM = M(0x3a332c);
mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.16, 8, 1, true), shadeM, null, -0.88, 2.05, -1.5, false); mesh(new THREE.SphereGeometry(0.03, 8, 6), bulbM, null, -0.88, 2.0, -1.5, false);
mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.16, 8, 1, true), offM, null, 0.88, 2.05, -1.5, false);
const skyNight = canvasTex(256, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#0a1230"); gr.addColorStop(0.6, "#1b2a5c"); gr.addColorStop(1, "#2a3570"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = rng(8); for (let x = 0; x < w;) { const bw = 24 + R() * 40, bh = 140 + R() * 220; g.fillStyle = "#0a0f22"; g.fillRect(x, h - bh, bw, bh);
    for (let yy = h - bh + 8; yy < h - 6; yy += 14) for (let xx = x + 5; xx < x + bw - 6; xx += 10) if (R() < 0.33) { g.fillStyle = R() < 0.7 ? "#ffd27a" : "#9fd0ff"; g.fillRect(xx, yy, 4, 6); } x += bw + 3; }
  g.fillStyle = "#f4f1e6"; g.beginPath(); g.arc(70, 70, 14, 0, 7); g.fill(); });
mesh(new THREE.PlaneGeometry(0.8, 1.6), new THREE.MeshBasicMaterial({ map: skyNight }), null, -1.45, 1.6, -1.595, false);
[[-1.88, -1.82], [-1.08, -1.02]].forEach(([a, b]) => boxMM(a, 0.75, -1.6, b, 2.45, -1.55, trimM)); boxMM(-1.88, 0.75, -1.6, -1.02, 0.8, -1.55, trimM); boxMM(-1.88, 2.4, -1.6, -1.02, 2.45, -1.55, trimM);
{ const b = mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.3, 6), woodM, null, 1.55, 0.68, -1.4); b.rotation.z = 0.18; const hd = boxMM(-0.13, -0.04, -0.03, 0.13, 0.04, 0.03, M(0x8a6a3a)); hd.position.set(1.67, 0.05, -1.38); }
boxMM(0.9, 0.42, -1.42, 1.98, 0.48, -1.02, woodM); boxMM(0.92, 0, -1.4, 0.98, 0.42, -1.05, woodM); boxMM(1.9, 0, -1.4, 1.96, 0.42, -1.05, woodM);
/* v2: the shop's front (z ≈ +2.6, behind the hook camera, so the wide shot is unchanged): a wall with the big shop window
   (the same night city), wainscot + trim, a door frame, two wall lamps (warm shade, no halo sprite). The POV over his
   shoulder looks this way, so the phone sits in front of the shop instead of a bare floor; the gold reaches it on the bookings. */
const FZ = 2.6;
boxMM(-2.3, 0, FZ, -1.35, 3, FZ + 0.15, wallM, null, false); boxMM(0.75, 0, FZ, 2.3, 3, FZ + 0.15, wallM, null, false);
boxMM(-1.35, 2.35, FZ, 0.75, 3, FZ + 0.15, wallM, null, false); boxMM(-1.35, 0, FZ, 0.75, 0.9, FZ + 0.15, wallM, null, false);
boxMM(-2.3, 0, FZ - 0.04, 2.3, 0.95, FZ, wainM, null, false); boxMM(-2.3, 0.95, FZ - 0.06, 2.3, 0.99, FZ, trimM, null, false);
{ const sky = mesh(new THREE.PlaneGeometry(2.1, 1.45), new THREE.MeshBasicMaterial({ map: skyNight }), null, -0.3, 1.625, FZ + 0.08, false); sky.rotation.y = Math.PI; }
[[-1.4, -1.33], [0.73, 0.8]].forEach(([a, b]) => boxMM(a, 0.9, FZ - 0.05, b, 2.4, FZ, trimM)); boxMM(-1.4, 2.33, FZ - 0.05, 0.8, 2.4, FZ, trimM); boxMM(-1.4, 0.9, FZ - 0.05, 0.8, 0.97, FZ, trimM);
boxMM(-0.42, 0.97, FZ - 0.04, -0.38, 2.33, FZ, trimM);   // the window's mullion
boxMM(1.15, 0, FZ - 0.05, 1.22, 2.2, FZ, trimM); boxMM(1.9, 0, FZ - 0.05, 1.97, 2.2, FZ, trimM); boxMM(1.15, 2.15, FZ - 0.05, 1.97, 2.2, FZ, trimM);
boxMM(1.22, 0, FZ - 0.02, 1.9, 2.15, FZ, M(0x2b2620), null, false);   // the door
const shadeF = new THREE.MeshBasicMaterial({ color: 0x3a332c, side: THREE.DoubleSide });
[-1.85, 2.08].forEach((x) => mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.16, 8, 1, true), shadeF, null, x, 2.05, FZ - 0.12, false));
const frontL = new THREE.PointLight(0xffb066, 0, 4.5, 1.6); frontL.position.set(0.1, 2.1, FZ - 0.5); scene.add(frontL);

/* v2: beyond the phone in the POV (his sight line meets the floor at ≈ x 1.2, z 1.9): the shop's second chair, empty, on a rug */
{ const chromeM = M(0xb8bcc4, { metalness: 0.6, roughness: 0.35 }), leatherM = M(0x1d1d20, { roughness: 0.55 }), g = new THREE.Group(); scene.add(g);
  mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.04, 16), chromeM, g, 0, 0.02, 0); mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.4, 10), chromeM, g, 0, 0.24, 0);
  boxMM(-0.26, 0.44, -0.24, 0.26, 0.56, 0.26, leatherM, g); boxMM(-0.26, 0.56, -0.3, 0.26, 1.12, -0.2, leatherM, g);
  boxMM(-0.3, 0.73, -0.2, -0.24, 0.79, 0.22, leatherM, g); boxMM(0.24, 0.73, -0.2, 0.3, 0.79, 0.22, leatherM, g);
  boxMM(-0.17, 0.12, 0.42, 0.17, 0.15, 0.56, chromeM, g);
  g.position.set(1.25, 0, 1.95); g.rotation.y = -2.5; }
{ const rug = mesh(new THREE.PlaneGeometry(1.5, 1.0), M(0x5a3a2a, { roughness: 0.9 }), null, 1.05, 0.004, 1.85, false); rug.rotation.x = -Math.PI / 2; rug.rotation.z = 0.35; }

// the barber chair (facing +z) at the origin. Armrests: AR_Y = their top (A had 0.72: too low for his elbow → the long straight arm)
const AR_Y = Z.rig?.armrestY ?? 0.79;
{ const chromeM = M(0xb8bcc4, { metalness: 0.6, roughness: 0.35 }), leatherM = M(0x1d1d20, { roughness: 0.55 });
  mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.04, 16), chromeM, null, 0, 0.02, 0); mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.4, 10), chromeM, null, 0, 0.24, 0);
  boxMM(-0.26, 0.44, -0.24, 0.26, 0.56, 0.26, leatherM); boxMM(-0.26, 0.56, -0.3, 0.26, 1.12, -0.2, leatherM);
  boxMM(-0.3, AR_Y - 0.06, -0.2, -0.24, AR_Y, 0.22, leatherM); boxMM(0.24, AR_Y - 0.06, -0.2, 0.3, AR_Y, 0.22, leatherM);
  [-0.27, 0.27].forEach((x) => boxMM(x - 0.012, 0.56, 0.12, x + 0.012, AR_Y - 0.06, 0.16, chromeM));   // the armrest posts
  boxMM(-0.17, 0.12, 0.42, 0.17, 0.15, 0.56, chromeM); }

/* ================= Kenan + his phone ================= */
const SKC = Z.rig?.skin ?? 0x9e7560;   // v2: less saturated than v1's 0xa8714c (read orange in full gold)
const KEN = person({ skin: SKC, hairC: 0x16110d, hair: "fade", beard: true, shirt: 0x24262b, pants: 0x2a2d36, lips: 0x7a4030, iris: 0x22150c });
const hold = makeFaceHold(M(SKC), M(0xc99478), Object.assign({ noThumb: true, fingerR: 0.0061, tipIn: -0.0012, seg: 14 }, Z.rig?.hand || {}));
const phone = makePhone();
KEN.arms[0].hand.visible = false;   // his right hand is the built phone hand (hold.hand)
const RIG = Object.assign({
  pos: [0, 0.68, -0.02], lean: 0.12, twist: 0.05, hy: -0.2, hp: 0.62, hr: -0.04,
  up: [-0.08, -0.9, 0.42], fa: [0.6, 0.55, 0.58],
  // v1 fix (A's weak point: a long straight resting left arm): the forearm lies along the raised armrest, elbow bent behind,
  // the hand relaxed over the armrest's front end
  leftHand: [0.27, AR_Y + 0.035, 0.17], leftPole: [0.35, -0.25, -1], leftPalm: [0.05, -1, 0.05],
}, Z.rig || {});
const BASE = {
  pos: RIG.pos, yaw: 0, lean: RIG.lean, twist: RIG.twist, side: 0, hy: RIG.hy, hp: RIG.hp, hr: RIG.hr,
  face: { blink: 0.5, ly: -1, lx: -0.5, brow: 0.2, smile: 0.08 }, breath: 0.8,
  palm: [null, V(...RIG.leftPalm).normalize()], handMode: ["open", "flat"],
  feet: [V(-0.1, 0.19, 0.5), V(0.11, 0.19, 0.52)], kneePole: V(0, 0.6, 1).normalize(),
};

/* the thumb: three capsules in the PHONE's local space (x right, y up, z out of the screen; the screen at z = PH_D/2).
   Root = the thumb's base in the palm (makeFaceHold's T0), MCP just outside the right edge, then a 2-bone IK (proximal +
   distal) to the tip target; the knuckle bends out of the screen. The tip touches the glass on each huss onset. */
const thumbG = new THREE.Group(); phone.g.add(thumbG);
// v2: a normal-size thumb (was Ø 22 / 20 / 18 mm: read oversized at 0.4 m): Ø 17 / 15.5 / 14.5 mm, a little shorter
const TSK = M(SKC), TR = hold.thumbRoot, TL = [0.031, 0.027], TRAD = Z.rig?.thumbR ?? [0.0074, 0.0071, 0.0068];   // v3: Ø 14.8 / 14.2 / 13.6 mm (v2 16.6 / 16 / 15.4 read huge in the POV)
const tcap = (r, len) => { const m = mesh(new THREE.CapsuleGeometry(r, len, 4, 12), TSK, thumbG, 0, 0, 0, false); m.userData.len = len; return m; };
const tMeta = tcap(TRAD[0], 0.03), tProx = tcap(TRAD[1], TL[0] - 0.008), tDist = tcap(TRAD[2], TL[1] - 0.008);
const tNail = mesh(new THREE.CylinderGeometry(0.0028, 0.0028, 0.0008, 12), M(0xc49a82), thumbG, 0, 0, 0, false); tNail.scale.set(1, 1, 1.35);
function placeCap(m, A, B, stretch) {
  m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, B.clone().sub(A).normalize());
  if (stretch) m.scale.y = Math.max(0.5, (A.distanceTo(B) - 0.008) / m.userData.len);
}
const SCR_Z = PH_D / 2;
const spt = (p) => V((p.x - 195) * PT, (422 - p.y) * PT, 0);   // screen points → phone local
/* v8 (owner on v7: "while clicking Mirza the finger does not stretch to him, but clicks the guy below him"): the two phalanges
   (31 + 27 mm) could not reach his row from the low MCP, so the IK clamped and the tip stopped ~1 row short (63 pt low).
   v9 (owner on v8: "why the hell did u change thumb movement on other ones, i told you only on the third"): the reach fix is gated
   to the Mirza tap only, by cue (REACH_ON, set per frame in renderAt from c.books[Mirza].tap). Everywhere else the MCP is v7's,
   exactly (no slide). In the Mirza window, when the tip is further than REACH (95 % of the phalanges: knuckle still bent ~143°),
   the MCP slides UP along the phone's right edge (x unchanged: it stays off the glass) by the smallest amount that reaches, capped
   at a META_MAX metacarpal. The slide is 0 at both window edges (Zakaži and Dalje are in reach), so the motion is continuous. */
const REACH = 0.95 * (TL[0] + TL[1]), META_MAX = 0.047;
let REACH_ON = false;
let MCP_LIFT = 0;   // v9: the hook taps only (renderAt): the thick v1 hook thumb's joints ride its extra radius higher off the glass
function mcpFor(tip) {
  // the MCP joint sits low on the right edge (the thumb lies along the edge at rest) and follows the target a little (v7)
  const MCP = V(0.046 + 0.18 * (tip.x - 0.03), -0.055 + 0.2 * (tip.y + 0.02), 0.003);
  MCP.z += MCP_LIFT;
  if (!REACH_ON || MCP.distanceTo(tip) <= REACH) return MCP;
  // the smallest slide dy ≥ 0 with |tip − (MCP + dy·ŷ)| = REACH (closed form), capped so |TR − MCP| ≤ META_MAX
  const dx = tip.x - MCP.x, dz = tip.z - MCP.z, ry = REACH * REACH - dx * dx - dz * dz;
  let dy = ry > 0 ? Math.max(0, (tip.y - MCP.y) - Math.sqrt(ry)) : tip.y - MCP.y;
  const mx = MCP.x - TR.x, mz = MCP.z - TR.z, my = META_MAX * META_MAX - mx * mx - mz * mz;
  if (my > 0) dy = Math.min(dy, Math.sqrt(my) - (MCP.y - TR.y)); else dy = 0;
  MCP.y += Math.max(0, dy);
  return MCP;
}
function solveThumb(tip) {   // tip = the tip's centre (phone local)
  const MCP = mcpFor(tip);
  const d = tip.clone().sub(MCP); let L = d.length(); const dir = d.clone().normalize();
  const a = TL[0], b = TL[1]; L = clamp(L, 0.012, a + b - 0.001);
  const x = (a * a - b * b + L * L) / (2 * L), h = Math.sqrt(Math.max(0, a * a - x * x));
  const pole = V(0.35, 0, 1); const pp = pole.sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
  const KN = MCP.clone().add(dir.clone().multiplyScalar(x)).add(pp.multiplyScalar(h));
  const TIP = MCP.clone().add(dir.clone().multiplyScalar(L));
  placeCap(tMeta, TR, MCP, true); placeCap(tProx, MCP, KN); placeCap(tDist, KN, TIP);
  const nd = TIP.clone().sub(KN).normalize();
  tNail.position.copy(TIP.clone().sub(nd.clone().multiplyScalar(0.004))).add(V(0, 0, TRAD[2] * 0.8)); { // a flat oval nail on the back of the tip: its face looks out of the glass (+z), its long axis along the thumb
    const zv = V(nd.x, nd.y, 0).normalize(), yv = V(0, 0, 1), xv = yv.clone().cross(zv);
    tNail.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xv, yv, zv)); }
  return { MCP, KN, TIP };
}
/* the tip's path: rest over the right edge (lower half), an arc to each target, down on the onset, up again; back to rest
   between bookings so the landed row and its stripe are never under the thumb */
const TG = Phones.targets();
const REST = { x: 0.064, y: -0.02 };   // the thumb lifted off to the right of the phone (covers no row)
const WP = [{ t: 0, x: REST.x, y: REST.y, h: 0.003 }];
let hookLift = () => 0;
/* v9 (owner on v8: "on the opening scene the first huss huss huss, we need to just make it look like his thumb is clicking something on
   the phone also, so he doesnt stay still"): in the wide hook only the thumb moves (hand + phone keep v1's hook pose): it comes in off
   its rest, touches the glass on each triplet-1 huss onset (c.t1, the same instants as the chest heaves) and lifts a little between
   them, then settles back to REST, from where the booking path (v7) takes over. The hook thumb is v1's thicker one (hookThumb × the
   radius, see renderAt), so its contact height carries that extra radius: it rests on the glass, never sinks into it. */
{
  // the tap spot (screen pt) near the right edge, so the thumb's base stays in view past the phone's edge; between taps the tip lifts
  // and eases back out toward the edge (UP pt), which is what reads in the wide shot (the press itself points away from the lens)
  const HP = Z.rig?.hookTap ?? { x: 345, y: 520 }, HJ = [[0, 0], [-5, 8], [3, -5]], OUT = 95;
  const h0 = TRAD[2] * ((Z.rig?.hookThumb ?? 1.42) - 1), t1 = c.t1;
  const P = HJ.map(([dx, dy]) => spt({ x: HP.x + dx, y: HP.y + dy })), Q = HJ.map(([dx, dy]) => spt({ x: HP.x + dx + OUT, y: HP.y + dy - 30 }));
  WP.push({ t: t1[0] - 0.3, x: REST.x, y: REST.y, h: 0.003 });
  t1.forEach((tt, j) => WP.push({ t: tt - 0.08, x: Q[j].x, y: Q[j].y, h: h0 + 0.010 }, { t: tt, x: P[j].x, y: P[j].y, h: h0 }, { t: tt + 0.07, x: Q[j].x, y: Q[j].y, h: h0 + 0.010 }));
  WP.push({ t: t1[2] + 0.34, x: REST.x, y: REST.y, h: 0.003 });
  // the thick thumb's proximal phalanx would graze the phone's edge on the press: its MCP rides that extra radius higher (eased in off
  // the rest and back out before the rest; 0 everywhere else, so every other frame keeps v7's MCP)
  const lift = TRAD[1] * ((Z.rig?.hookThumb ?? 1.42) - 1) + 0.001;   // + 1 mm clearance
  hookLift = (t) => lift * sio(seg(t, t1[0] - 0.3, t1[0] - 0.08)) * (1 - sio(seg(t, t1[2] + 0.07, t1[2] + 0.34)));
}
c.books.forEach((b, i) => {
  const pts = [TG.zakazi[i], { x: TG.name[i].x - 40, y: TG.name[i].y }, TG.dalje].map(spt);   // v9: v7's aim for every tap (Mirza's too: the gated reach lets it land)
  b.tap.forEach((tt, j) => {
    // v2 (longer gaps): the thumb waits at rest and comes in just before each tap, so it never hangs over the sheet or a row
    const prev = j ? b.tap[j - 1] : -9, next = j < 2 ? b.tap[j + 1] : 99;
    if (tt - prev > 0.55) WP.push({ t: tt - 0.26, x: REST.x, y: REST.y, h: 0.003 });
    WP.push({ t: tt - 0.07, x: pts[j].x, y: pts[j].y, h: 0.007 }, { t: tt, x: pts[j].x, y: pts[j].y, h: 0 }, { t: tt + 0.06, x: pts[j].x, y: pts[j].y, h: 0.008 });
    if (next - tt > 0.55) WP.push({ t: tt + 0.28, x: REST.x, y: REST.y, h: 0.003 });
  });
});
WP.sort((a, b) => a.t - b.t);
/* v9: the Mirza tap window, by cue: from the lift off booking 3's Zakaži to the approach of its Dalje */
const MIRZA = (() => { const i = Z.raspored.booked.findIndex((b) => b[0] === "Mirza"), tp = c.books[i].tap; return [tp[0] + 0.06, tp[2] - 0.07]; })();
function tipAt(t) {
  let i = 0; while (i < WP.length - 1 && WP[i + 1].t <= t) i++;
  const A = WP[i], B = WP[Math.min(i + 1, WP.length - 1)];
  if (A === B || t <= A.t) return V(A.x, A.y, SCR_Z + TRAD[2] + A.h);
  const p = sio(seg(t, A.t, B.t)), dist = Math.hypot(B.x - A.x, B.y - A.y);
  const arc = Math.sin(Math.PI * p) * Math.min(0.012, dist * 0.35);
  return V(lerp(A.x, B.x, p), lerp(A.y, B.y, p), SCR_Z + TRAD[2] + lerp(A.h, B.h, p) + arc);
}

/* ================= the captured screen ================= */
const SEQ = {};
{
  const want = Phones.segments(c), have = window.SCREENS || [];
  want.forEach((w) => { const h = have.find((x) => x.id === w.id); if (!h || Math.abs(h.t0 - w.t0) > 1e-3 || h.n !== w.n) console.error(`[op] assets/screens/${w.id} is stale: run node tools/capture-screens.mjs`); });
  await Promise.all(have.map(async (sq) => {
    const imgs = await Promise.all(Array.from({ length: sq.n }, (_, j) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = `assets/screens/${sq.id}/${String(j).padStart(3, "0")}.jpg`; })));
    SEQ[sq.id] = { t0: sq.t0, n: sq.n, imgs };
  }));
}
function showScreen(t) {
  const q = SEQ.R; if (!q) return;
  const im = q.imgs[clamp(Math.round((t - q.t0) * FPS), 0, q.n - 1)];
  if (im && im !== phone.cur) { phone.tex.image = im; phone.tex.needsUpdate = true; phone.cur = im; }
}

/* ================= motion ================= */
// triplet 1: a breath heave on each huss (rises with the onset, eases back)
/* v7: he keeps breathing under the CTA: the same heave on every CTA huss (c.breaths) */
const HEAVES = [...c.t1, ...(c.breaths || [])];
const heave = (t) => { let v = 0; for (const b of HEAVES) { const k = t - b; if (k > -0.09 && k < 0.7) v = Math.max(v, k < 0 ? sio((k + 0.09) / 0.09) : Math.exp(-k * 5.5)); } return v; };
const blinkAt = (t) => { let b = 0; for (const x of [1.7, 3.0, 4.45]) { const k = t - x; if (k > 0 && k < 0.16) b = Math.max(b, 1 - Math.abs(k - 0.06) / 0.1); } return clamp(b); };
// the light: 0 (cold) → 1 (gold), one eased step per landing
const LV = (t) => c.books.reduce((s, b) => s + sio(seg(t, b.light, b.light + 0.4)) / 3, 0);
const LC = Z.light.cold, LG = Z.light.gold;
const tmpC = new THREE.Color(), tmpC2 = new THREE.Color(), tmpSk = new THREE.Color();
const mixHex = (a, b, k) => tmpC.setHex(a).lerp(tmpC2.setHex(b), k).getHex();
const lerp3 = (a, b, p) => a.map((v, i) => lerp(v, b[i], p));

function poseAt(t) {
  const hv = heave(t);
  const pose = Object.assign({}, BASE, {
    pos: [BASE.pos[0], BASE.pos[1] + 0.004 * hv, BASE.pos[2]], lean: BASE.lean - 0.035 * hv, hp: BASE.hp + 0.02 * hv,
    breath: 0.8 + 1.4 * hv, face: Object.assign({}, BASE.face, { blink: Math.max(0.5, blinkAt(t)) }),
  });
  pose.hands = [V(0, 1, 0), V(...RIG.leftHand)];
  apply(KEN, pose);
  const S = KEN.sh[0].getWorldPosition(V(0, 0, 0));
  const E = S.clone().add(V(...RIG.up).normalize().multiplyScalar(0.29));
  const FA = V(...RIG.fa).normalize(), WR = E.clone().add(FA.clone().multiplyScalar(0.27));
  const eye = KEN.head.localToWorld(V(0, 0.14, 0.09));
  return { pose, S, E, WR, FA, eye, hv };
}

/* ================= camera ================= */
const HOOK = { pos: V(0.72, 1.36, 2.45), look: V(0.0, 1.02, 0.1), fov: 36 };
/* the POV: D metres from the phone back along his eye line, then `lat` to his right/up so the lens clears his head (≥ 0.2 m) */
/* v2: over HIS shoulder: the camera sits `sh` from his right shoulder joint (behind, above, outside) and looks at the phone
   (+ `look`), so the shoulder + tee sleeve stay in the foreground at the frame's lower edge, the shop front beyond */
const POVO = Object.assign({ sh: [-0.43, 0.50, -0.44], look: [0.012, -0.05, 0], fov: 13.5, push: 0.05, creep: 0.03, ap: 10 }, Z.rig?.pov || {});
const tanF = (f) => Math.tan(f * Math.PI / 360), atanF = (x) => Math.atan(x) * 360 / Math.PI;
function sph(o) { const r = o.length(); return { r, az: Math.atan2(o.x, o.z), el: Math.asin(clamp(o.y / r, -1, 1)) }; }
function camAt(t, P, eye, S, q) {   // P = the phone's centre, eye = his eye, S = his right shoulder (world), q = the phone's rotation
  const hv = heave(t);
  /* v6: the phone keeps the hook pose (its screen faces his eyes), so the POV is placed in the PHONE's frame: `D` m from the phone,
     `a` degrees off the screen's normal, toward `phi` (0 = the phone's +x, 90 = its top). a 20 / phi 75 sits above and just in
     front of his forehead: the screen reads upright (measured image roll 0.2°, camera.up = world up, no roll) and 20° off-axis,
     and the sight line clears his head by ≥ 7 cm (REVIEW round 6). Without `a` the v2–v5 shoulder offset `sh` is used. */
  let endPos;
  if (POVO.a != null && q) { const A = POVO.a * Math.PI / 180, F = POVO.phi * Math.PI / 180, ax = (x, y, z) => V(x, y, z).applyQuaternion(q);
    endPos = P.clone().add(ax(0, 0, 1).multiplyScalar(Math.cos(A)).add(ax(1, 0, 0).multiplyScalar(Math.cos(F) * Math.sin(A))).add(ax(0, 1, 0).multiplyScalar(Math.sin(F) * Math.sin(A))).multiplyScalar(POVO.D)); }
  else endPos = S.clone().add(V(...POVO.sh));
  const end = { pos: endPos, look: P.clone().add(V(...POVO.look)) };
  const s0 = sph(HOOK.pos.clone().sub(HOOK.look)), s1 = sph(end.pos.clone().sub(end.look));
  let az1 = s1.az; while (az1 > s0.az) az1 -= Math.PI * 2;   // round his RIGHT side (azimuth decreasing)
  /* v7: after booking 3 the camera eases back out along the same path (the orbit reversed) to frame 0's wide framing: `back` 0 → 1 */
  const back = c.pull != null ? sio(seg(t, c.pull, c.pullEnd)) : 0, fwd = 1 - back;
  const p = eio(seg(t, c.orbit, c.orbitEnd + 0.12)) * fwd;   // one eased orbit (the last 0.12 s overlaps the push)
  const r = lerp(s0.r, s1.r, (eo(seg(t, c.orbit, c.orbitEnd + 0.12)) * 0.35 + eio(seg(t, c.orbit, c.orbitEnd + 0.12)) * 0.65) * fwd);
  const az = lerp(s0.az, az1, p), el = lerp(s0.el, s1.el, p);
  const look = HOOK.look.clone().lerp(end.look, p);
  const pos = look.clone().add(V(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(r));
  // zoom: hook drift 0.5 % + the breath pushes, then the push to 1.10× and the creep to 1.15× (as a lens push: tan(fov/2))
  // v7: the pull-out lands on frame 0's framing exactly (drift / push / creep back to 1); no camera breath push under the CTA (calm)
  const drift = 1 + 0.005 * seg(t, 0, c.orbit) * fwd, breath = 1 + 0.012 * (t < c.orbitEnd ? hv : 0);
  const push = 1 + (POVO.push * sio(seg(t, c.orbitEnd - 0.05, c.pushEnd)) + POVO.creep * seg(t, c.pushEnd, c.creepEnd)) * fwd;
  const fov0 = lerp(HOOK.fov, POVO.fov, p);
  const fov = atanF(tanF(fov0) / (drift * breath * push));
  return { pos, look, fov, focus: lerp(pos.distanceTo(HOOK.look), pos.distanceTo(P), p), ap: lerp(5, POVO.ap ?? 1.6, p) };
}

/* ================= light ================= */
function lightAt(t, P) {
  const k = LV(t);
  hemi.color.setHex(mixHex(LC.hs, LG.hs, k)); hemi.groundColor.setHex(mixHex(LC.hg, LG.hg, k)); hemi.intensity = lerp(LC.hi, LG.hi, k);
  key.color.setHex(mixHex(LC.kc, LG.kc, k)); key.intensity = lerp(LC.ki, LG.ki, k); key.target.position.set(0, 0.8, 0); key.position.set(-4, 6, 4);
  sconceL.position.set(-0.88, 1.9, -1.05); sconceL.intensity = lerp(LC.sc, LG.sc, k); shadeM.color.setHex(mixHex(LC.shade, LG.shade, k));
  sconceR.intensity = 0;
  frontL.intensity = (LG.front ?? 2.2) * k; shadeF.color.setHex(mixHex(0x3a332c, LG.shade, k));
  winLight.position.set(-1.45, 1.7, -1.0); winLight.intensity = lerp(LC.win, LG.win, k);
  goldFill.position.set(0.2, 2.4, 1.6); goldFill.intensity = LG.gold * k; if (LG.goldC) goldFill.color.setHex(LG.goldC);
  phoneLight.position.copy(P).add(V(0, 0, 0.2).applyQuaternion(phone.g.quaternion)); phoneLight.color.setHex(mixHex(LC.phone, LG.phone, k)); phoneLight.intensity = lerp(LC.pi, LG.pi, k); phoneLight.distance = 1.2;
  faceLight.position.set(0.9, 1.7, 1.6); faceLight.intensity = 0.5;
  return k;
}

/* ================= render ================= */
let lastT = -1;
function renderAt(t) {
  t = clamp(t, 0, T.total);
  if (t === lastT) return; lastT = t;
  const R = poseAt(t);
  /* v6 (owner on v5: "on opening he should not tilt phone to match scene moving onto him, phone and hand stay as they are"):
     the hand + phone keep v1's hook pose (the screen faces his eyes) from frame 0 to the end. No wrist turn toward the lens
     (v4 orbitTurn, v2/v3 POV turn) and no wrist roll for the POV (v1): only the camera moves. The POV reads the screen because the
     camera sits where his unchanged grip shows it upright (config.js rig.pov, chosen by measurement: see REVIEW round 6). */
  const back = c.pull != null ? sio(seg(t, c.pull, c.pullEnd)) : 0;   // v7: the pull-out also eases the hand's LOOK back to the hook's (never its pose)
  const pk = eio(seg(t, c.orbit + 0.3, c.pushEnd)) * (1 - back);   // only for the hand's look (narrower/darker in the POV), never its pose
  const pp = hold.place(R.WR, R.FA, R.eye);
  phone.g.position.copy(pp.pos); phone.g.quaternion.copy(pp.q); phone.g.updateMatrixWorld(true);
  const pose = Object.assign({}, R.pose, { hands: [R.WR, V(...RIG.leftHand)], poles: [R.E.clone().sub(R.S.clone().add(R.WR).multiplyScalar(0.5)).normalize(), V(...RIG.leftPole).normalize()] });
  apply(KEN, pose);
  KEN.arms[0].hand.visible = false;
  REACH_ON = t > MIRZA[0] && t < MIRZA[1];   // v9: the reach fix only while the thumb goes to Mirza and back
  MCP_LIFT = hookLift(t);   // v9: 0 outside the hook taps
  solveThumb(tipAt(t));
  /* v3: the wide hook is v1's hand (owner: "in the v1 video it was perfect"): v1's fingers (r 8.4 mm, now 6.1) and thumb (Ø 22/20/18,
     now 16.6/16/15.4) are the same capsules thickened across their axis (capsule y = its axis), easing to the v2 slim hand in the orbit */
  { const hk1 = 1 - sio(seg(t, c.orbit, c.orbit + 0.7)) * (1 - back), fk = 1 + ((Z.rig?.hookFinger ?? 1.377) - 1) * hk1, tk = 1 + ((Z.rig?.hookThumb ?? 1.42) - 1) * hk1;
    (hold.hand.userData.fingers || []).forEach((m) => { m.scale.x = m.scale.z = fk; });
    [tMeta, tProx, tDist].forEach((m) => { m.scale.x = m.scale.z = tk; }); }
  /* v3 (owner's v2 POV: "thumb and palm huge and pink"): in the POV the hand recedes: the palm/heel a little narrower, the right
     forearm slimmer (Ø 8 → 6.6 cm, it is the nearest thing to the lens), and the hand + forearm skin darker (the screen lights his
     face, not the back of his hand), eased in with the turn into the POV (pk), so the phone is the brightest thing in frame */
  { const pv = pk, sh = Z.rig?.povShrink ?? 0.12, dk = Z.rig?.povDark ?? 0.36;
    hold.hand.children.slice(0, 2).forEach((m) => { m.userData.s0 = m.userData.s0 || m.scale.clone(); m.scale.set(m.userData.s0.x * (1 - sh * pv), m.userData.s0.y, m.userData.s0.z * (1 - 0.5 * sh * pv)); });
    const fa = KEN.arms[0].fa; fa.scale.x = fa.scale.z = 1 - 0.18 * pv;
    // the hook keeps v1's skin (0xa8714c: v2's paler 0x9e7560 read lavender-white in the phone light); v2's tone from the orbit on
    const col = tmpSk.setHex(Z.rig?.hookSkin ?? 0xa8714c).lerp(tmpC2.setHex(SKC), sio(seg(t, c.orbit + 0.4, c.orbit + 0.9)) * (1 - back)).multiplyScalar(1 - dk * pv);
    [hold.hand.children[0].material, TSK, fa.material].forEach((m) => m.color.copy(col)); }
  showScreen(t);
  const cam = camAt(t, pp.pos, R.eye, R.S, pp.q);
  camera.up.copy(UP); camera.position.copy(cam.pos); camera.fov = cam.fov; camera.lookAt(cam.look); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  // an eye on the far side of the head is hidden, so it never pokes past the faceted silhouette (ovako-zaradjujes-b)
  { const hc = KEN.head.children[0].getWorldPosition(V(0, 0, 0));
    KEN.eyes.forEach((e, i) => { const ep = e.g.getWorldPosition(V(0, 0, 0)); const vis = ep.clone().sub(hc).normalize().dot(camera.position.clone().sub(ep).normalize()) > 0.28; e.g.visible = vis; KEN.brows[i].visible = vis; }); }
  const k = lightAt(t, pp.pos);
  // the grade: each step spreads out of the phone (the ovako gold flood), from the last level to the next
  const lv = (x) => lerp3(LC.grade, LG.grade, x);
  let A = lv(k), Bg = lv(k), fl = 1;
  for (const b of c.books) { if (t >= b.light && t < b.light + 0.4) { const i = c.books.indexOf(b); A = lv(i / 3); Bg = lv((i + 1) / 3); fl = sio(seg(t, b.light, b.light + 0.4)); } }   // v2: eased in (eo jumped on the first frames)
  const fp = proj(pp.pos);
  post.uniforms.gradeA.value.set(...A); post.uniforms.gradeB.value.set(...Bg); post.uniforms.flood.value = fl; post.uniforms.floodC.value.set(clamp(fp.x / W, -0.2, 1.2), 1 - fp.y / H);
  post.uniforms.expo.value = lerp(LC.expo, LG.expo, k); post.uniforms.bloom.value = 0;   // SPEC: no bloom
  post.uniforms.focus.value = cam.focus; post.uniforms.ap.value = cam.ap; post.uniforms.alpha.value = 1;
  post.uniforms.frame.value = Math.round(t * FPS) % 97;
  renderer.setClearColor(0x0b0b0b, 1);
  renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, camera);
  renderer.setRenderTarget(null); renderer.clear(); renderer.render(postScene, postCam);
  if (window.__AUDIT) window.__AUDIT.push({ t, cam: cam.pos.toArray(), head: KEN.head.children[0].getWorldPosition(V(0, 0, 0)).toArray() });
}

allLightsOff();
renderer.compile(scene, camera);
renderAt(window.__hfThreeTime || 0);
resolveReady();
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__opRender = renderAt;
window.__opDbg = { setReach: (v) => { REACH_ON = v; }, MIRZA: () => MIRZA, THREE, KEN, phone, hold, camera, V, TG, WP, thumbG, tDist, tipAt, solveThumb, spt, PT, SCR_Z, proj };   // v8: thumb QA (tap offsets)
if (Z.dbg) {   // QA only (config.js dbg: true, never in a render): v6 POV search readout drawn on the page for snapshots
  renderAt(3.0); lastT = -1;
  const ph = phone.g, P = ph.position.clone(), X = V(1, 0, 0).applyQuaternion(ph.quaternion), Y = V(0, 1, 0).applyQuaternion(ph.quaternion), N = V(0, 0, 1).applyQuaternion(ph.quaternion);
  const HD = KEN.head.children[0].getWorldPosition(V(0, 0, 0)), SR = KEN.sh[0].getWorldPosition(V(0, 0, 0)), D2 = (a) => (a * 180 / Math.PI).toFixed(1);
  const segD = (A, B, Q) => { const ab = B.clone().sub(A), tt = clamp(Q.clone().sub(A).dot(ab) / ab.lengthSq()); return A.clone().add(ab.multiplyScalar(tt)).distanceTo(Q); };
  const met = (C) => { const v = P.clone().sub(C).normalize(), right = v.clone().cross(UP).normalize(), up2 = right.clone().cross(v);
    return { off: Math.acos(clamp(-v.dot(N), -1, 1)), roll: Math.atan2(Y.dot(right), Y.dot(up2)), hc: segD(C, P, HD), sc: segD(C, P, SR), ch: C.distanceTo(HD) }; };
  const f = (v) => v.toArray().map((x) => +x.toFixed(3));
  const lines = [`P ${f(P)} X ${f(X)} Y ${f(Y)} N ${f(N)} head ${f(HD)} shR ${f(SR)}`];
  const cur = met(camera.position); lines.push(`v6 cam ${f(camera.position)} off ${D2(cur.off)} roll ${D2(cur.roll)} hc ${cur.hc.toFixed(3)} sc ${cur.sc.toFixed(3)} fov ${camera.fov.toFixed(1)}`);
  const cands = [];
  for (let a = 10; a <= 50; a += 2.5) for (let phi = 0; phi < 360; phi += 7.5) for (const Dd of [0.8, 1.0, 1.2, 1.4]) {
    const A = a * Math.PI / 180, F = phi * Math.PI / 180, dir = N.clone().multiplyScalar(Math.cos(A)).add(X.clone().multiplyScalar(Math.cos(F) * Math.sin(A))).add(Y.clone().multiplyScalar(Math.sin(F) * Math.sin(A)));
    const C = P.clone().add(dir.multiplyScalar(Dd)), m = met(C); if (m.hc < 0.19 || m.ch < 0.3 || m.sc < 0.1) continue;
    cands.push({ a, phi, Dd, C, m, s: Math.abs(m.roll) * 2 + m.off }); }
  cands.sort((p, q) => p.s - q.s);
  cands.slice(0, 14).forEach((k) => lines.push(`a ${k.a} phi ${k.phi} D ${k.Dd} C ${f(k.C)} off ${D2(k.m.off)} roll ${D2(k.m.roll)} hc ${k.m.hc.toFixed(3)} sc ${k.m.sc.toFixed(3)} rel-shR ${f(k.C.clone().sub(SR))}`));
  { let mh = 9, mt = 0, ms = 9, mst = 0; for (let tt = 0; tt <= 2.6; tt += 1 / 60) { renderAt(tt); lastT = -1; const hd = KEN.head.children[0].getWorldPosition(V(0, 0, 0)), cp = camera.position;
      const dh = cp.distanceTo(hd); if (dh < mh) { mh = dh; mt = tt; } const sl = segD(cp, phone.g.position, hd); if (tt > 2.32 && sl < ms) { ms = sl; mst = tt; } }
    lines.splice(2, 0, `camera to head centre min ${mh.toFixed(3)} m at ${mt.toFixed(2)} s · POV sight line to head centre min ${ms.toFixed(3)} m at ${mst.toFixed(2)} s`); }
  const pre = document.createElement("pre"); pre.setAttribute("style", "position:absolute;left:10px;top:10px;right:10px;z-index:999;font:19px/1.3 monospace;color:#0f0;background:#000;white-space:pre-wrap");
  pre.textContent = lines.join("\n"); document.getElementById("root").appendChild(pre);
}
