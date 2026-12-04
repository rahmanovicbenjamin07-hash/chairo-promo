/* Direction A · "Zadnji u radnji": the shop after closing. Kenan sits in his own barber chair (the one at the origin, facing +z),
   the shop dark, one warm sconce, the cold street through the window; his phone in his right hand lights his face. Frame 0. */
import * as K from "../shared/kit.js";
const { THREE, V, UP, M, mesh, boxMM, canvasTex, rng, person, apply, makePhone, makeFaceHold, stubPhone, shoot, allLightsOff,
  hemi, key, sconceL, sconceR, faceLight, phoneLight, winLight } = K;

/* ---- the shop (world.js geometry: back wall, wainscot, mirror + station, window, pole, the chair) ---- */
const checker = canvasTex(512, 512, (g, w, h) => { const n = 4, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? "#1c1c1e" : "#d8d2c2"; g.fillRect(i * s, j * s, s, s); } });
checker.wrapS = checker.wrapT = THREE.RepeatWrapping; checker.repeat.set(6, 6);
const floor = mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshStandardMaterial({ map: checker, roughness: 0.55 }), null, 0, 0, 1, false); floor.rotation.x = -Math.PI / 2;
const wallM = M(0x34373d), wainM = M(0x515151), trimM = M(0xd9d2c2), woodM = M(0x6b4a33), blk = M(0x1b1b1d);
boxMM(-3, 0, -1.75, 3, 3, -1.6, wallM, null, false); boxMM(-3, 0, -1.6, 3, 0.95, -1.56, wainM, null, false); boxMM(-3, 0.95, -1.6, 3, 0.99, -1.54, trimM, null, false);
boxMM(-2.3, 0, -1.75, -2.15, 3, 4, wallM, null, false); boxMM(2.15, 0, -1.75, 2.3, 3, 4, wallM, null, false); boxMM(-3, 2.95, -1.75, 3, 3.05, 4, M(0x26282c), null, false);
const mirTex = canvasTex(256, 384, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#2a3550"); gr.addColorStop(0.5, "#1a2236"); gr.addColorStop(1, "#2c3448"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
mesh(new THREE.PlaneGeometry(1.0, 1.2), new THREE.MeshStandardMaterial({ map: mirTex, roughness: 0.7 }), null, 0, 1.75, -1.595, false);
boxMM(-0.55, 1.1, -1.6, 0.55, 1.15, -1.56, trimM); boxMM(-0.55, 2.35, -1.6, 0.55, 2.4, -1.56, trimM); boxMM(-0.55, 1.1, -1.6, -0.5, 2.4, -1.56, trimM); boxMM(0.5, 1.1, -1.6, 0.55, 2.4, -1.56, trimM);
boxMM(-0.75, 0.86, -1.6, 0.75, 0.92, -1.2, woodM); boxMM(-0.72, 0, -1.58, 0.72, 0.86, -1.24, M(0x2a2420));
mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.16, 8), M(0x3f7a8a), null, -0.4, 1.0, -1.4);
const shadeM = new THREE.MeshBasicMaterial({ color: 0xc8823e, side: THREE.DoubleSide }), bulbM = new THREE.MeshBasicMaterial({ color: 0xb07840 }), offM = M(0x3a332c);
// after hours: only the LEFT sconce is on (warm shade, no halo); the right one is off
mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.16, 8, 1, true), shadeM, null, -0.88, 2.05, -1.5, false); mesh(new THREE.SphereGeometry(0.03, 8, 6), bulbM, null, -0.88, 2.0, -1.5, false);
mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.16, 8, 1, true), offM, null, 0.88, 2.05, -1.5, false);
const skyNight = canvasTex(256, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#0a1230"); gr.addColorStop(0.6, "#1b2a5c"); gr.addColorStop(1, "#2a3570"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = rng(8); for (let x = 0; x < w;) { const bw = 24 + R() * 40, bh = 140 + R() * 220; g.fillStyle = "#0a0f22"; g.fillRect(x, h - bh, bw, bh);
    for (let yy = h - bh + 8; yy < h - 6; yy += 14) for (let xx = x + 5; xx < x + bw - 6; xx += 10) if (R() < 0.33) { g.fillStyle = R() < 0.7 ? "#ffd27a" : "#9fd0ff"; g.fillRect(xx, yy, 4, 6); } x += bw + 3; }
  g.fillStyle = "#f4f1e6"; g.beginPath(); g.arc(70, 70, 14, 0, 7); g.fill(); });
mesh(new THREE.PlaneGeometry(0.8, 1.6), new THREE.MeshBasicMaterial({ map: skyNight }), null, -1.45, 1.6, -1.595, false);
[[-1.88, -1.82], [-1.08, -1.02]].forEach(([a, b]) => boxMM(a, 0.75, -1.6, b, 2.45, -1.55, trimM)); boxMM(-1.88, 0.75, -1.6, -1.02, 0.8, -1.55, trimM); boxMM(-1.88, 2.4, -1.6, -1.02, 2.45, -1.55, trimM);
// a broom leaning on the wall + the bench: the day is done
{ const b = mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.3, 6), woodM, null, 1.55, 0.68, -1.4); b.rotation.z = 0.18; const hd = boxMM(-0.13, -0.04, -0.03, 0.13, 0.04, 0.03, M(0x8a6a3a)); hd.position.set(1.67, 0.05, -1.38); }
boxMM(0.9, 0.42, -1.42, 1.98, 0.48, -1.02, woodM); boxMM(0.92, 0, -1.4, 0.98, 0.42, -1.05, woodM); boxMM(1.9, 0, -1.4, 1.96, 0.42, -1.05, woodM);
// the barber chair (facing +z) at the origin
{ const chromeM = M(0xb8bcc4, { metalness: 0.6, roughness: 0.35 }), leatherM = M(0x1d1d20, { roughness: 0.55 });
  mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.04, 16), chromeM, null, 0, 0.02, 0); mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.4, 10), chromeM, null, 0, 0.24, 0);
  boxMM(-0.26, 0.44, -0.24, 0.26, 0.56, 0.26, leatherM); boxMM(-0.26, 0.56, -0.3, 0.26, 1.12, -0.2, leatherM);
  boxMM(-0.3, 0.66, -0.2, -0.24, 0.72, 0.22, leatherM); boxMM(0.24, 0.66, -0.2, 0.3, 0.72, 0.22, leatherM);
  boxMM(-0.17, 0.12, 0.42, 0.17, 0.15, 0.56, chromeM); }

/* ---- Kenan, sitting back in his own chair, phone in his right hand (the arm built from the elbow out, screen to his eyes) ---- */
const { KEN, pp, eye } = K.barberWithPhone({
  pose: { pos: [0, 0.68, -0.02], yaw: 0, lean: 0.12, twist: 0.05, side: 0, hy: -0.2, hp: 0.62, hr: -0.04,
    face: { blink: 0.5, ly: -1, lx: -0.5, brow: 0.2, smile: 0.08 }, breath: 0.8,
    hands: [V(-0.2, 0.9, 0.3), V(0.27, 0.76, 0.14)], palm: [null, V(0, -1, 0.15).normalize()], handMode: ["open", "open"],
    feet: [V(-0.1, 0.19, 0.5), V(0.11, 0.19, 0.52)], kneePole: V(0, 0.6, 1).normalize() },
  up: V(-0.08, -0.9, 0.42), fa: V(0.6, 0.55, 0.58) });

/* ---- light: night, the shop off; a cool light off the screen on his face, the one warm sconce, the cold window ---- */
allLightsOff();
hemi.color.setHex(0x2a3a66); hemi.groundColor.setHex(0x140e0c); hemi.intensity = 0.7;
key.color.setHex(0x86a2ff); key.intensity = 0.7; key.target.position.set(0, 0.8, 0); key.position.set(-4, 6, 4);
sconceL.position.set(-0.88, 1.9, -1.05); sconceL.intensity = 2.0;
winLight.position.set(-1.45, 1.7, -1.0); winLight.intensity = 2.5;
phoneLight.position.copy(pp.pos).add(V(0.02, 0.1, -0.12).applyQuaternion(pp.q).multiplyScalar(1)); phoneLight.position.copy(pp.pos.clone().add(V(0, 0, 0.12).applyQuaternion(pp.q))); phoneLight.intensity = 0.7; phoneLight.distance = 1.6;
faceLight.position.set(0.9, 1.7, 1.6); faceLight.intensity = 0.5;

/* ---- the hook camera: a front three-quarter from his left, waist-up, face in the upper third ---- */
K.run(Object.assign({ hook: { pos: V(0.72, 1.36, 2.45), look: V(0.0, 1.02, 0.1), fov: 36, ap: 5 } }, K.qaCams(pp, eye)), KEN, { expo: 1.5 });
