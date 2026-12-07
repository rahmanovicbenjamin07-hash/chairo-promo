/* Direction A · "Noćna radnja": the ovako-zaradjujes-b low-poly shop, lights ON (the hook must read in full light), seen from
   Kenan's POV behind the counter. The street door has just been kicked in; four guys in black 3-hole ski masks aim hair dryers at
   the lens like pistols; Senad is in the barber chair in front, cape on, hands up. Cold blue night grade. Frame 0. */
import * as K from "../shared/kit.js";
import { robber, cape } from "../shared/heist.js";
const { THREE, V, UP, M, mesh, boxMM, canvasTex, rng, person, apply, allLightsOff, hemi, key, sconceL, sconceR, faceLight, winLight, goldFill } = K;

/* ---- the shop, looking at the shop front (z = -1.8) ---- */
const checker = canvasTex(512, 512, (g, w) => { const n = 4, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? "#1c1c1e" : "#d8d2c2"; g.fillRect(i * s, j * s, s, s); } });
checker.wrapS = checker.wrapT = THREE.RepeatWrapping; checker.repeat.set(7, 7);
const floor = mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshStandardMaterial({ map: checker, roughness: 0.5 }), null, 0, 0, 1.5, false); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
const wallM = M(0x3a4150), wainM = M(0x515151), trimM = M(0xd9d2c2), woodM = M(0x6b4a33), frameM = M(0x1b1b1d);
const ZW = -1.8;
// front wall with a door opening (x -0.55..0.55) and two big windows
boxMM(-3, 0, ZW - 0.1, -0.55, 0.9, ZW, wainM); boxMM(0.55, 0, ZW - 0.1, 3, 0.9, ZW, wainM);
boxMM(-3, 2.35, ZW - 0.1, 3, 3.2, ZW, wallM); boxMM(-3, 0, ZW - 0.1, -2.2, 3.2, ZW, wallM); boxMM(2.2, 0, ZW - 0.1, 3, 3.2, ZW, wallM);
boxMM(-0.72, 0.9, ZW - 0.1, -0.55, 2.35, ZW, wallM); boxMM(0.55, 0.9, ZW - 0.1, 0.72, 2.35, ZW, wallM);
// side walls + ceiling
boxMM(-2.3, 0, ZW, -2.2, 3.2, 4.5, wallM); boxMM(2.2, 0, ZW, 2.3, 3.2, 4.5, wallM); boxMM(-3, 3.1, ZW, 3, 3.2, 4.5, M(0x2a2e36), null, false);
boxMM(-2.2, 0, ZW, -2.15, 0.95, 4.5, wainM); boxMM(2.15, 0, ZW, 2.2, 0.95, 4.5, wainM);
// the night street through the windows and the door
const street = canvasTex(512, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#0c1638"); gr.addColorStop(1, "#24356e"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = rng(3); for (let x = 0; x < w;) { const bw = 30 + R() * 50, bh = 90 + R() * 120; g.fillStyle = "#0a0f22"; g.fillRect(x, h - bh, bw, bh);
    for (let yy = h - bh + 8; yy < h - 30; yy += 14) for (let xx = x + 5; xx < x + bw - 6; xx += 10) if (R() < 0.3) { g.fillStyle = R() < 0.7 ? "#ffd27a" : "#9fd0ff"; g.fillRect(xx, yy, 4, 6); } x += bw + 4; }
  g.fillStyle = "#3a3f4a"; g.fillRect(0, h - 26, w, 26); });
mesh(new THREE.PlaneGeometry(6, 2.6), new THREE.MeshBasicMaterial({ map: street }), null, 0, 1.2, ZW - 1.2, false);
// window frames (thin) + the shop name on the glass, mirrored (seen from inside)
[[-2.2, -0.72], [0.72, 2.2]].forEach(([a, b]) => { boxMM(a, 0.9, ZW - 0.06, b, 0.96, ZW + 0.02, trimM); boxMM(a, 2.29, ZW - 0.06, b, 2.35, ZW + 0.02, trimM); boxMM((a + b) / 2 - 0.02, 0.96, ZW - 0.06, (a + b) / 2 + 0.02, 2.29, ZW + 0.02, trimM); });
// the door: kicked in, hanging open into the shop on its left hinge, glass panel, push bar
{ const d = new THREE.Group(); d.position.set(-0.55, 0, ZW); d.rotation.y = -1.25; K.scene.add(d);
  boxMM(0, 0, -0.03, 1.08, 2.3, 0.03, frameM, d); const gl = mesh(new THREE.PlaneGeometry(0.86, 1.7), new THREE.MeshStandardMaterial({ color: 0x7f9ccc, transparent: true, opacity: 0.35, roughness: 0.1 }), d, 0.54, 1.3, 0.035, false);
  boxMM(0.12, 1.0, 0.03, 0.96, 1.05, 0.07, M(0xb8bcc4, { metalness: 0.6, roughness: 0.3 }), d); }
// door frame
boxMM(-0.6, 0, ZW - 0.1, -0.55, 2.35, ZW + 0.02, frameM); boxMM(0.55, 0, ZW - 0.1, 0.6, 2.35, ZW + 0.02, frameM); boxMM(-0.6, 2.3, ZW - 0.1, 0.6, 2.35, ZW + 0.02, frameM);
// ceiling panel lights (lit shades, no halo) + a barber pole by the door
[[-1.1, 0.2], [1.1, 0.2], [-1.1, 2.4], [1.1, 2.4]].forEach(([x, z]) => mesh(new THREE.BoxGeometry(0.9, 0.03, 0.3), new THREE.MeshBasicMaterial({ color: 0xf4f1ea }), null, x, 3.08, z, false));
{ const poleT = canvasTex(64, 256, (g, w, h) => { for (let y = -h; y < h * 2; y += 48) { g.fillStyle = "#f2efe6"; g.fillRect(0, y, w, h); }
    g.save(); g.transform(1, 0.55, 0, 1, 0, 0); for (let y = -h; y < h; y += 48) { g.fillStyle = "#b22a2a"; g.fillRect(0, y, w, 16); g.fillStyle = "#2a4ab2"; g.fillRect(0, y + 24, w, 16); } g.restore(); });
  mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.6, 16), new THREE.MeshStandardMaterial({ map: poleT, roughness: 0.4 }), null, 0.85, 1.9, ZW + 0.12); }
// a waiting bench along the left wall + coat hooks; a mirror station on the right wall
boxMM(-2.15, 0.42, -1.4, -1.75, 0.48, 0.6, woodM); boxMM(-2.15, 0, -1.3, -2.1, 0.42, 0.5, woodM);
{ const mir = mesh(new THREE.PlaneGeometry(1.4, 1.1), new THREE.MeshStandardMaterial({ color: 0x5a6a88, roughness: 0.15, metalness: 0.3 }), null, 2.14, 1.75, 0.9, false); mir.rotation.y = -Math.PI / 2;
  boxMM(1.85, 0.86, 0.1, 2.15, 0.92, 1.7, woodM); boxMM(1.88, 0, 0.12, 2.15, 0.86, 1.68, M(0x2a2420)); }
// the counter edge in the very front (Kenan's side): just its top edge at the bottom of frame
boxMM(-1.6, 0.85, 3.25, 1.6, 0.95, 3.6, M(0x3a2a20));

/* ---- four robbers, black 3-hole knit masks, dryers aimed at the lens ---- */
const CAM = V(-0.12, 1.52, 4.0);
const aimAt = (dx, dy) => CAM.clone().add(V(dx, dy, 0));
const R1 = robber({ x: 0.3, z: 1.85, yaw: -0.15, aim: aimAt(-0.45, -0.12), reach: 0.55, dryer: 0x1d1d20, hp: 0.04, hy: -0.05,
  look: { shirt: 0x1f2126, pants: 0x1c1e22, skin: 0xc48c68 }, face: { brow: -0.8, ly: 0.1 },
  left: V(0.62, 0.82, 1.85), leftMode: "fist", leftPalm: V(-1, 0, 0) });
const R2 = robber({ x: -0.62, z: 0.85, yaw: 0.25, aim: aimAt(-1.0, 0.0), reach: 0.55, dryer: 0xe8a3b5, dryerO: { btn: 0x222222 }, hp: 0.02, hy: 0.1, hr: 0.05,
  look: { shirt: 0x3a3e46, pants: 0x2a2c32, skin: 0xd09a78 }, face: { brow: -0.6 } });
const R3 = robber({ x: 0.85, z: 0.75, yaw: -0.3, aim: aimAt(-0.3, 0.0), reach: 0.55, dryer: 0xf2efe6, dryerO: { btn: 0x515151 }, hp: 0.0, hy: -0.12,
  look: { shirt: 0x2a3a2c, pants: 0x22252a, skin: 0xb98060 }, face: { brow: -0.7 } });
const R4 = robber({ x: -0.05, z: 0.1, yaw: 0.05, aim: aimAt(-0.7, 0.1), reach: 0.55, dryer: 0xa32a2a, hp: -0.02, hy: 0.02,
  look: { shirt: 0x2c2f4a, pants: 0x1f2128, skin: 0xc89070 }, face: { brow: -0.5 } });
// the leader's duffel bag in his left hand
{ const bag = mesh(new THREE.CapsuleGeometry(0.12, 0.3, 6, 14), M(0x2b2b2e, { roughness: 0.8 }), null, 0.64, 0.52, 1.85); bag.rotation.z = Math.PI / 2; bag.scale.set(1, 1, 0.85);
  mesh(new THREE.TorusGeometry(0.07, 0.012, 6, 14, Math.PI), M(0x111111), null, 0.64, 0.64, 1.85); }

/* ---- Senad in the barber chair in the foreground left, cape on, hands up, terrified ---- */
const chairX = -0.5, chairZ = 1.85, cy = 0.62;
{ const chromeM = M(0xb8bcc4, { metalness: 0.6, roughness: 0.35 }), leatherM = M(0x1d1d20, { roughness: 0.55 });
  const g = new THREE.Group(); g.position.set(chairX, 0, chairZ); g.rotation.y = 0.35; K.scene.add(g);
  mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.04, 16), chromeM, g, 0, 0.02, 0); mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.4, 10), chromeM, g, 0, 0.24, 0);
  boxMM(-0.26, 0.44, -0.24, 0.26, 0.56, 0.26, leatherM, g); boxMM(-0.26, 0.56, -0.3, 0.26, 1.12, -0.2, leatherM, g);
  boxMM(-0.3, 0.66, -0.2, -0.24, 0.72, 0.22, leatherM, g); boxMM(0.24, 0.66, -0.2, 0.3, 0.72, 0.22, leatherM, g); }
const SEN = person({ skin: 0xd6a07c, hairC: 0x2a211b, hair: "fade", fadeC: 0x4a3a2e, beard: false, shirt: 0x6b7f9a, pants: 0x2a2d36, lips: 0x9a5a48 });
{ const yaw = 0.35, P0 = V(chairX, cy, chairZ - 0.02);
  const f = (x, y, z) => V(x, y, z).applyAxisAngle(UP, yaw).add(V(chairX, 0, chairZ));
  apply(SEN, { pos: [P0.x, P0.y, P0.z], yaw, lean: -0.05, hy: -0.2, hp: -0.05, hr: 0.04,
    face: { brow: 1, open: 0.7, round: 0.8, lx: 0.5 }, breath: 1,
    hands: [f(-0.27, 1.42, 0.12), f(0.25, 1.44, 0.12)], poles: [f(-1, -0.6, 0).sub(V(chairX, 0, chairZ)), f(1, -0.6, 0).sub(V(chairX, 0, chairZ))],
    palm: [V(0, 0, 1).applyAxisAngle(UP, yaw), V(0, 0, 1).applyAxisAngle(UP, yaw)], handMode: ["open", "open"],
    feet: [f(-0.1, 0.16, 0.52), f(0.12, 0.16, 0.5)], kneePole: V(0, 0.6, 1).applyAxisAngle(UP, yaw) });
  cape(SEN, 0x16161a); }

/* ---- light: full light, cold. Ceiling panels as a strong cool key + soft fill, the street cold blue ---- */
allLightsOff();
hemi.color.setHex(0xb8c8ec); hemi.groundColor.setHex(0x2a2420); hemi.intensity = 1.5;
key.color.setHex(0xdfe8ff); key.intensity = 1.5; key.position.set(1.5, 6, 4.5); key.target.position.set(0, 1, 0.5);
sconceL.color.setHex(0xe8eeff); sconceL.position.set(-1.1, 2.8, 1.8); sconceL.intensity = 3; sconceL.distance = 6;
sconceR.color.setHex(0xe8eeff); sconceR.position.set(1.1, 2.8, 1.8); sconceR.intensity = 3; sconceR.distance = 6;
faceLight.color.setHex(0xfff0e0); faceLight.position.set(0, 1.7, 3.6); faceLight.intensity = 2.0; faceLight.distance = 6;
winLight.position.set(0, 1.6, -1.4); winLight.intensity = 2.0;

const cams = {
  hook: { pos: CAM, look: V(-0.12, 1.22, 1.2), fov: 58, ap: 1.5, focus: 2.05 },
  mask: { pos: V(0.15, 1.65, 2.0), look: V(0.1, 1.62, 0.95), fov: 30, ap: 0.5 },
  hand: { pos: V(0.4, 1.4, 2.1), look: V(0.0, 1.32, 1.4), fov: 32, ap: 0.5 },
  side: { pos: V(2.6, 1.5, 2.0), look: V(0, 1.3, 0.8), fov: 40, ap: 0.5 },
  senad: { pos: V(0.4, 1.4, 3.6), look: V(chairX, 1.2, chairZ), fov: 34, ap: 0.5 },
};
const cn = new URLSearchParams(location.search).get("cam") || "hook";
if (cn !== "hook") document.querySelectorAll(".cap").forEach((e) => (e.style.display = "none"));
K.shoot(cams[cn], { expo: 1.35, grade: [0.92, 0.98, 1.1], bloom: 0 });
window.__done = true;
