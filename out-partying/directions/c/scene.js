/* Direction C · "U autu ispred radnje": 1 a.m., the shop is closed and dark; Kenan sits in his parked car in front of it, still in
   his apron, the phone in his right hand. Seen from outside his open driver's window (he faces +z; the shop is across the car, behind him).
   The camera, outside his open window, will push in through it and rise over his left shoulder and settle over the phone: his POV. Frame 0. */
import * as K from "../shared/kit.js";
const { THREE, V, M, mesh, boxMM, canvasTex, rng, allLightsOff, hemi, key, faceLight, phoneLight, winLight, homeLamp, sconceL } = K;

/* ---- outside: the street; the shop front on the passenger side (−x), dark, "Brko Barber" on the unlit sign; a street lamp
   (a warm unlit shade, no halo) behind the camera's left ---- */
const road = mesh(new THREE.PlaneGeometry(30, 30), M(0x1c1e24), null, 0, 0, 0, false); road.rotation.x = -Math.PI / 2;
boxMM(-4.6, 0, -8, -2.2, 0.15, 8, M(0x3a3c42), null, false);                                 // the pavement
boxMM(-5.0, 0, -8, -4.6, 4.5, 8, M(0x3b3530), null, false);                                  // the building
const signTex = canvasTex(512, 96, (g, w, h) => { g.fillStyle = "#151515"; g.fillRect(0, 0, w, h); g.fillStyle = "#7a7468"; g.font = '800 54px "Plus Jakarta Sans", sans-serif'; g.textAlign = "center"; g.fillText("BRKO BARBER", w / 2, 68); });
mesh(new THREE.PlaneGeometry(2.6, 0.48), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.8 }), null, -4.59, 2.75, 0.1, false).rotation.y = Math.PI / 2;
const winTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#0d1018"; g.fillRect(0, 0, w, h); g.fillStyle = "#1d2230"; g.fillRect(30, 150, 60, 100); g.fillRect(150, 140, 70, 110); g.fillStyle = "rgba(150,170,220,.12)"; g.beginPath(); g.moveTo(20, 0); g.lineTo(80, 0); g.lineTo(0, 200); g.lineTo(0, 120); g.fill(); });
mesh(new THREE.PlaneGeometry(2.4, 1.8), new THREE.MeshBasicMaterial({ map: winTex }), null, -4.59, 1.25, 0.1, false).rotation.y = Math.PI / 2;
{ const pt = canvasTex(64, 256, (g, w, h) => { g.fillStyle = "#cfcabd"; g.fillRect(0, 0, w, h); for (let i = -4; i < 12; i++) { g.save(); g.translate(0, i * 32); g.transform(1, 0.5, 0, 1, 0, 0); g.fillStyle = i % 2 ? "#7a2e28" : "#23406f"; g.fillRect(0, 0, w, 12); g.restore(); } });
  mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.7, 14), new THREE.MeshStandardMaterial({ map: pt, roughness: 0.5 }), null, -4.45, 1.6, 1.7, false); }
mesh(new THREE.CylinderGeometry(0.05, 0.06, 4.2, 8), M(0x2a2c30), null, -3.9, 2.1, -1.8);
mesh(new THREE.CylinderGeometry(0.1, 0.22, 0.22, 10, 1, true), new THREE.MeshBasicMaterial({ color: 0xd08a44, side: THREE.DoubleSide }), null, -3.6, 4.15, -1.8, false);
const sky = canvasTex(512, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#070b1c"); gr.addColorStop(1, "#1b2550"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
mesh(new THREE.PlaneGeometry(30, 12), new THREE.MeshBasicMaterial({ map: sky }), null, -5.05, 9, 0, false).rotation.y = Math.PI / 2;

/* ---- the car: a simple low-poly interior. He sits in the driver's seat (left side: x = 0); passenger seat at x = −0.72 ---- */
const trimC = M(0x1d1f23), seatC = M(0x2b2d33), dashC = M(0x18191c);
boxMM(-1.15, 0.2, -0.9, 0.5, 0.3, 1.1, trimC);                                                // the floor
[0, -0.72].forEach((x) => { boxMM(x - 0.25, 0.3, -0.28, x + 0.25, 0.5, 0.22, seatC);          // seat cushions
  const bk = boxMM(-0.24, 0, -0.06, 0.24, 0.68, 0.06, seatC); bk.position.set(x, 0.82, -0.32); bk.rotation.x = -0.22;
  boxMM(x - 0.12, 1.2, -0.46, x + 0.12, 1.36, -0.36, seatC); });                              // headrests
boxMM(-1.15, 0.7, 0.62, 0.5, 0.98, 1.05, dashC);                                              // the dashboard
boxMM(-0.44, 0.3, 0.2, -0.28, 0.62, 0.7, trimC);                                              // centre console
// the steering wheel (in front of him) on its column
{ const sw = mesh(new THREE.TorusGeometry(0.17, 0.018, 8, 24), M(0x141414), null, 0, 0.98, 0.42); sw.rotation.x = -0.35;
  const col = mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.3, 8), M(0x141414), null, 0, 0.92, 0.56); col.rotation.x = 1.2; }
// the dash clock: a small dim screen in the centre of the dash ("01:12": the proof of the hour, no other copy)
const clk = canvasTex(256, 128, (g, w, h) => { g.fillStyle = "#07080a"; g.fillRect(0, 0, w, h); g.fillStyle = "#9fc4ff"; g.font = '700 64px "Inter", sans-serif'; g.textAlign = "center"; g.fillText("01:12", w / 2, 86); });
{ const cs = mesh(new THREE.PlaneGeometry(0.16, 0.08), new THREE.MeshBasicMaterial({ map: clk, color: 0x8a8a8a }), null, -0.36, 1.0, 0.64, false); cs.rotation.set(-0.5, Math.PI, 0); cs.rotation.order = "YXZ"; cs.rotation.set(-0.45, Math.PI, 0); }
// the body: roof, A-pillars, the door on his left with its window frame, the B-pillar, the passenger door
boxMM(-1.15, 1.48, -0.9, 0.5, 1.53, 0.7, M(0x232428));
const pil = (x) => { const p = boxMM(-0.04, -0.33, -0.04, 0.04, 0.33, 0.04, trimC); p.position.set(x, 1.22, 0.86); p.rotation.x = -0.6; };
pil(0.46); pil(-1.11);
boxMM(0.46, 0.2, -0.9, 0.52, 0.86, 0.95, M(0x3a4048)); boxMM(0.44, 0.86, -0.95, 0.54, 0.9, 0.95, trimC);   // his door (window open above it)
boxMM(0.46, 0.9, -0.5, 0.52, 1.5, -0.42, trimC);                                            // B-pillar
boxMM(-1.18, 0.2, -0.9, -1.12, 0.98, 0.95, M(0x26282d));                                       // passenger door
// a takeaway coffee cup in the console holder, his work cape folded on the passenger seat
mesh(new THREE.CylinderGeometry(0.04, 0.032, 0.12, 10), M(0xe8e4da), null, -0.36, 0.68, 0.3); mesh(new THREE.CylinderGeometry(0.041, 0.041, 0.015, 10), M(0x1b1b1d), null, -0.36, 0.745, 0.3);
{ const cp = boxMM(-0.17, -0.02, -0.14, 0.17, 0.02, 0.14, M(0x141414)); cp.position.set(-0.72, 0.53, -0.02); cp.rotation.y = 0.2; }

/* ---- him: in the driver's seat, a bit slumped, turned slightly toward the camera; the phone in his right hand over the wheel ---- */
const { KEN, pp, eye } = K.barberWithPhone({
  look: { shirt: 0x3a3226 },   // a brown work jacket over the black tee
  pose: { pos: [0, 0.66, -0.06], yaw: 0.3, lean: -0.05, twist: -0.05, side: 0.02, hy: -0.55, hp: 0.55, hr: 0.02,
    face: { blink: 0.45, ly: -1, lx: -0.9, brow: 0.2, smile: 0.06 }, breath: 0.8,
    hands: [V(-0.15, 0.95, 0.3), V(0.4, 0.95, 0.28)], palm: [null, V(0, -1, 0).normalize()], handMode: ["open", "open"],
    poles: [V(-0.6, -1, -0.5), V(0.3, -1, -0.6).normalize()],
    feet: [V(-0.12, 0.26, 0.66), V(0.12, 0.26, 0.64)], kneePole: V(0, 0.6, 1).normalize() },
  up: V(-0.05, -0.9, 0.4), fa: V(0.45, 0.55, 0.7) });

/* ---- light: cold night, the warm street lamp from the front right, the screen on his face ---- */
allLightsOff();
hemi.color.setHex(0x2a3a66); hemi.groundColor.setHex(0x140e0c); hemi.intensity = 0.6;
key.color.setHex(0x86a2ff); key.intensity = 0.5; key.target.position.set(0, 0.8, 0.5); key.position.set(-3, 6, 6);
homeLamp.position.set(2.0, 3.0, 2.5); homeLamp.color.setHex(0xffa860); homeLamp.distance = 9; homeLamp.intensity = 3.2;   // the street lamp
winLight.position.set(1.5, 2.0, 1.5); winLight.intensity = 1.6;
phoneLight.position.copy(pp.pos.clone().add(V(0, 0, 0.12).applyQuaternion(pp.q))); phoneLight.intensity = 0.8; phoneLight.distance = 1.4;
faceLight.position.set(-0.7, 1.4, 0.8); faceLight.intensity = 0.35;

/* ---- the hook camera: from the passenger seat, his 3/4 face, the shop through the windshield ---- */
K.run(Object.assign({ hook: { pos: V(1.5, 1.38, 1.3), look: V(-0.05, 1.0, 0.1), fov: 38, ap: 4 } }, K.qaCams(pp, eye)), KEN, { expo: 1.5, grade: [0.94, 0.97, 1.08] });
