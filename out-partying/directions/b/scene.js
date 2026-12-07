/* Direction B · "Kod kuće": his small bedroom at 1 a.m. He sits hunched on the edge of the unmade bed, elbows near his knees,
   the phone low in his right hand; the bedside lamp is off, the room is lit by the cold window and the screen. The camera will
   crane up and over him (never through) into a top-down look at the phone: his POV. Frame 0. */
import * as K from "../shared/kit.js";
const { THREE, V, M, mesh, boxMM, canvasTex, rng, allLightsOff, hemi, key, faceLight, phoneLight, winLight, homeLamp } = K;

/* ---- the room: floor boards, walls, a window with the city, the bed (he sits on its front edge), a nightstand + lamp (off),
   a chair with his work jacket and the clipper case on it (he is a barber) ---- */
const wood = canvasTex(256, 256, (g, w, h) => { const R = rng(3); for (let i = 0; i < 4; i++) { g.fillStyle = ["#5a3e2b", "#4f3726", "#634430", "#553a28"][i]; g.fillRect(0, i * 64, w, 64); g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(0, i * 64, w, 2); g.fillRect(R() * w, i * 64, 2, 64); } });
wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(4, 4);
const f = mesh(new THREE.PlaneGeometry(7, 7), new THREE.MeshStandardMaterial({ map: wood, roughness: 0.7 }), null, 0, 0, 0.5, false); f.rotation.x = -Math.PI / 2;
const wm = M(0x2c3446), trimM = M(0xd9d2c2), woodM = M(0x6b4a33);
boxMM(-3, 0, -1.55, 3, 3, -1.4, wm, null, false); boxMM(-2.3, 0, -1.5, -2.15, 3, 3, wm, null, false); boxMM(2.15, 0, -1.5, 2.3, 3, 3, wm, null, false);
const skyNight = canvasTex(256, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#0a1230"); gr.addColorStop(0.6, "#1b2a5c"); gr.addColorStop(1, "#2a3570"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = rng(9); for (let x = 0; x < w;) { const bw = 24 + R() * 40, bh = 160 + R() * 220; g.fillStyle = "#0a0f22"; g.fillRect(x, h - bh, bw, bh);
    for (let yy = h - bh + 8; yy < h - 6; yy += 14) for (let xx = x + 5; xx < x + bw - 6; xx += 10) if (R() < 0.2) { g.fillStyle = R() < 0.7 ? "#ffd27a" : "#9fd0ff"; g.fillRect(xx, yy, 4, 6); } x += bw + 3; }
  g.fillStyle = "#f4f1e6"; g.beginPath(); g.arc(190, 60, 14, 0, 7); g.fill(); });
mesh(new THREE.PlaneGeometry(0.9, 1.3), new THREE.MeshBasicMaterial({ map: skyNight }), null, 0.95, 1.65, -1.395, false);
boxMM(0.47, 0.98, -1.4, 1.43, 1.02, -1.35, trimM); boxMM(0.47, 2.28, -1.4, 1.43, 2.32, -1.35, trimM); boxMM(0.47, 0.98, -1.4, 0.51, 2.32, -1.35, trimM); boxMM(1.39, 0.98, -1.4, 1.43, 2.32, -1.35, trimM);
// the bed: head against the back wall, he sits on its long front edge (the mattress front at z ≈ 0.0)
const bedM = M(0x3a4a5e), sheetM = M(0xd9d4c8), duvetM = M(0x4f5f78);
boxMM(-1.4, 0.0, -1.38, 0.3, 0.3, 0.05, bedM); boxMM(-1.38, 0.3, -1.36, 0.28, 0.48, 0.03, sheetM);
{ const d = boxMM(-1.2, -0.05, -0.55, 0.3, 0.05, 0.55, duvetM); d.position.set(-0.55, 0.52, -0.55); d.rotation.set(0.04, 0.12, -0.03); }
boxMM(-1.4, 0.0, -1.4, 0.3, 0.95, -1.33, bedM);
{ const p = boxMM(-0.25, -0.07, -0.16, 0.25, 0.07, 0.16, M(0xe8e4da)); p.position.set(-0.95, 0.56, -1.15); p.rotation.set(-0.3, 0.1, 0); }
// nightstand + lamp (off) on his left
boxMM(0.42, 0, -1.3, 0.86, 0.52, -0.9, woodM);
mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.18, 12, 1, true), M(0x6d6458, { side: THREE.DoubleSide }), null, 0.64, 0.78, -1.1, false); mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 6), M(0x1b1b1d), null, 0.64, 0.62, -1.1);
// a glass of water and a charger cable on the nightstand
mesh(new THREE.CylinderGeometry(0.03, 0.028, 0.1, 10), M(0x9fb8c8, { transparent: true, opacity: 0.6 }), null, 0.5, 0.57, -1.0);
// the chair on his right with the barber's black work cape + the clipper case
boxMM(-1.95, 0.44, -0.4, -1.5, 0.48, 0.05, woodM); boxMM(-1.95, 0.48, -0.42, -1.5, 1.0, -0.38, woodM); [[-1.93, -0.38], [-1.52, -0.38], [-1.93, 0.03], [-1.52, 0.03]].forEach(([x, z]) => boxMM(x - 0.02, 0, z - 0.02, x + 0.02, 0.44, z + 0.02, woodM));
{ const cp = boxMM(-0.22, -0.3, -0.01, 0.22, 0.3, 0.01, M(0x141414)); cp.position.set(-1.72, 0.72, -0.37); cp.rotation.x = 0.06; }
boxMM(-1.85, 0.48, -0.25, -1.6, 0.56, -0.05, M(0x2a2420));

// the door to the hall on the right wall, ajar: a warm sliver of hall light (the shade-style trick: an unlit warm plane, no halo)
boxMM(2.12, 0, 0.6, 2.16, 2.1, 1.5, M(0x232a38), null, false);
mesh(new THREE.PlaneGeometry(0.12, 2.0), new THREE.MeshBasicMaterial({ color: 0xb8803e }), null, 2.11, 1.0, 1.42, false).rotation.y = -Math.PI / 2;
{ const dr = boxMM(0, 0, -0.42, 0.04, 2.0, 0.42, M(0x6b5a48)); dr.position.set(1.95, 1.0, 0.95); dr.rotation.y = -0.35; }
/* ---- him: on the bed's front edge, leaning forward, elbows near the knees, the phone low in front of his chest ---- */
const { KEN, pp, eye } = K.barberWithPhone({
  look: { shirt: 0x5a5f66 },   // a grey t-shirt at home
  pose: { pos: [-0.25, 0.58, 0.12], yaw: 0, lean: 0.42, twist: 0.04, side: 0, hy: -0.14, hp: 0.78, hr: -0.03,
    face: { blink: 0.45, ly: -1, lx: -0.3, brow: 0.25, smile: 0.05 }, breath: 0.8,
    hands: [V(-0.3, 0.7, 0.5), V(-0.02, 0.7, 0.44)], palm: [null, V(-0.6, -0.3, 0.2).normalize()], handMode: ["open", "open"],
    poles: [V(-0.6, -1, -0.5), V(1, -0.4, -0.2).normalize()],
    feet: [V(-0.38, 0.05, 0.62), V(-0.1, 0.05, 0.6)], kneePole: V(0, 0.4, 1).normalize() },
  up: V(-0.02, -0.78, 0.62), fa: V(0.62, 0.12, 0.78) });

/* ---- light: cold window + the screen on his face; the lamp is off ---- */
allLightsOff();
hemi.color.setHex(0x2a3a66); hemi.groundColor.setHex(0x1a120c); hemi.intensity = 0.55;
key.color.setHex(0x86a2ff); key.intensity = 0.8; key.target.position.set(0, 0.8, -0.3); key.position.set(4.5, 6, 3.5);
winLight.position.set(0.95, 1.7, -0.9); winLight.intensity = 2.6;
phoneLight.position.copy(pp.pos.clone().add(V(0, 0, 0.12).applyQuaternion(pp.q))); phoneLight.intensity = 0.8; phoneLight.distance = 1.6;
faceLight.position.set(0.6, 1.4, 1.8); faceLight.intensity = 0.45;
homeLamp.position.set(1.9, 1.3, 1.3); homeLamp.color.setHex(0xffa860); homeLamp.intensity = 2.2;   // the hall light through the door gap

/* ---- the hook camera: low, straight in front, a touch to his left: he fills the lower two thirds, his face in the upper third ---- */
K.run(Object.assign({ hook: { pos: V(-1.05, 1.3, 3.1), look: V(-0.1, 0.72, 0.1), fov: 38, ap: 4 },
  crane: { pos: V(-0.2, 1.95, 0.55), look: pp.pos, fov: 40, ap: 3 } }, K.qaCams(pp, eye)), KEN, { expo: 1.55, grade: [0.96, 0.97, 1.04] });
