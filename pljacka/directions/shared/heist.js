/* directions/shared/heist.js — pljacka 3D props on top of kit.js (the ovako-zaradjujes-b rig):
   a real hair dryer (barrel, concentrator nozzle, back grille, handle, cord) held like a pistol, a 3-hole knit ski mask
   (balaclava) over the rig's head, black gloves, a barber cape, and a robber pose builder (right arm aimed at a point). */
import * as K from "./kit.js";
const { THREE, V, UP, M, mesh, canvasTex, person, apply } = K;

/* knit texture: vertical ribs */
export function knitTex(base = "#141416", rib = "#26262a") {
  const t = canvasTex(128, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 8) { g.fillStyle = rib; g.fillRect(x, 0, 3, h); }
    for (let y = 0; y < h; y += 6) { g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(0, y, w, 1); } });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); return t;
}

/* A hair dryer in local space: +z = where the nozzle points, +y = up, origin = the centre of the grip (inside the fist). */
export function makeDryer(color = 0x1c1c1f, o = {}) {
  const g = new THREE.Group(); K.scene.add(g);
  const body = M(color, { roughness: 0.38 }), dark = M(0x111113, { roughness: 0.5 }), grille = M(0x2a2a2e, { roughness: 0.6 });
  const L = o.len ?? 0.21, R = o.r ?? 0.046, by = 0.095;               // barrel length / radius / barrel axis height above the grip
  const bar = mesh(new THREE.CylinderGeometry(R, R * 1.02, L, 20), body, g, 0, by, 0.0); bar.rotation.x = Math.PI / 2;
  const back = mesh(new THREE.SphereGeometry(R * 1.02, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), body, g, 0, by, -L / 2); back.rotation.x = -Math.PI / 2; back.scale.y = 0.35;
  const grl = mesh(new THREE.CircleGeometry(R * 0.72, 20), grille, g, 0, by, -L / 2 - R * 0.36 - 0.001); grl.rotation.y = Math.PI;
  for (let i = -2; i <= 2; i++) { const s = mesh(new THREE.BoxGeometry(R * 1.3, 0.004, 0.004), dark, g, 0, by + i * 0.012, -L / 2 - R * 0.36 - 0.002); }
  // concentrator nozzle: a short tapered piece, dark, with an oval mouth
  const noz = mesh(new THREE.CylinderGeometry(R * 0.62, R * 0.92, 0.06, 20), dark, g, 0, by, L / 2 + 0.028); noz.rotation.x = Math.PI / 2;
  const mouth = mesh(new THREE.CircleGeometry(R * 0.5, 20), M(0x050505), g, 0, by, L / 2 + 0.0585); mouth.scale.set(1.15, 0.55, 1);
  // handle: slightly raked, from the barrel down through the fist
  const hl = 0.15, h = mesh(new THREE.CapsuleGeometry(0.019, hl, 4, 10), body, g, 0, by - 0.035 - hl / 2 + 0.03, -0.02); h.rotation.x = -0.18; h.scale.z = 1.25;
  // two buttons on the handle front
  mesh(new THREE.BoxGeometry(0.012, 0.022, 0.006), M(o.btn ?? 0xd9d2c2), g, 0, by - 0.06, 0.006).rotation.x = -0.18;
  // cord: from the handle bottom, a loose curve down and back
  const c0 = V(0, by - hl - 0.02, -0.04);
  const curve = new THREE.CatmullRomCurve3([c0, c0.clone().add(V(0.01, -0.1, -0.03)), c0.clone().add(V(0.05, -0.28, 0.02)), c0.clone().add(V(0.04, -0.5, -0.05)), c0.clone().add(V(-0.02, -0.75, -0.1))]);
  mesh(new THREE.TubeGeometry(curve, 30, 0.0065, 6), dark, g);
  return g;
}

/* Put a 3-hole knit balaclava over a kit.js person: the skull, jaw, ears and nose become knit; skin shows only in the eye
   and mouth holes (skin discs proud of the knit with a knit rim), brows hidden under the mask. */
export function maskify(P, o = {}) {
  const knit = new THREE.MeshStandardMaterial({ color: o.color ?? 0xffffff, map: knitTex(o.base, o.rib), roughness: 0.95 });
  const rimM = M(o.rim ?? 0x1e1e22, { roughness: 0.9 }), SK = M(P.o.skin);
  const head = P.head, HC = 0.12;
  head.children.slice(0, 5).forEach((m) => { if (m.isMesh) m.material = knit; });
  // the knit sits a touch outside the skull: one shell (also covers the hair)
  const shell = mesh(new THREE.IcosahedronGeometry(0.122, 2), knit, head, 0, HC + 0.004, -0.004); shell.scale.set(0.93, 1.12, 1.0);
  const neck = mesh(new THREE.CylinderGeometry(0.07, 0.085, 0.13, 12), knit, head, 0, -0.01, -0.005);
  P.brows.forEach((b) => (b.visible = false));
  head.traverse((m) => { if (m.userData.hair) m.visible = false; });
  // eye holes: one skin oval per eye, the eye moved forward onto it, a rolled knit rim around it
  P.eyes.forEach((e, i) => {
    const s = i ? 1 : -1;
    e.g.position.set(s * 0.042, HC + 0.022, 0.118);
    const d = mesh(new THREE.SphereGeometry(0.03, 14, 8), SK, head, s * 0.042, HC + 0.021, 0.108, false); d.scale.set(1.25, 0.78, 0.38);
    const r = mesh(new THREE.TorusGeometry(0.031, 0.0075, 6, 18), rimM, head, s * 0.042, HC + 0.021, 0.113, false); r.scale.set(1.25, 0.8, 1);
    r.rotation.y = s * 0.12;
  });
  // mouth hole
  P.mouth.position.set(0, HC - 0.058, 0.122);
  const md = mesh(new THREE.SphereGeometry(0.028, 14, 8), SK, head, 0, HC - 0.057, 0.112, false); md.scale.set(1.2, 0.72, 0.38);
  const mr = mesh(new THREE.TorusGeometry(0.03, 0.0075, 6, 18), rimM, head, 0, HC - 0.057, 0.117, false); mr.scale.set(1.2, 0.74, 1);
  return { shell };
}

export function glove(P, i, color = 0x161618) { const gm = M(color, { roughness: 0.7 }); P.arms[i].hand.traverse((m) => { if (m.isMesh) m.material = gm; }); }

/* a robber standing at x,z, facing +z (yaw), right arm aimed at `aim` (world) with a dryer, left arm down. */
export function robber(o) {
  const P = person(Object.assign({ skin: 0xc89070, hairC: 0x1a1410, hair: "none", shirt: 0x202226, pants: 0x1d1f24, longSleeve: true, shoes: 0x111111 }, o.look));
  thicken(P);
  const pos = V(o.x, 0.93, o.z), yaw = o.yaw ?? 0;
  const base = { pos: [pos.x, pos.y, pos.z], yaw, lean: o.lean ?? 0.02, twist: o.twist ?? 0, side: o.side ?? 0, hy: o.hy ?? 0, hp: o.hp ?? 0.0, hr: o.hr ?? 0,
    face: Object.assign({ brow: -0.5, ly: 0 }, o.face), breath: 0.5,
    feet: [V(pos.x - 0.13, 0.05, pos.z + 0.04).add(o.footR ?? V(0, 0, 0)), V(pos.x + 0.13, 0.05, pos.z - 0.04).add(o.footL ?? V(0, 0, 0))],
    kneePole: V(0, 0.2, 1).applyAxisAngle(UP, yaw) };
  apply(P, Object.assign({}, base, { hands: [pos.clone().add(V(-0.2, 0.1, 0.1)), pos.clone().add(V(0.25, 0, 0))] }));
  const S = P.sh[0].getWorldPosition(V(0, 0, 0));
  const dir = o.aim.clone().sub(S).normalize();
  const reach = o.reach ?? 0.5;
  const hR = S.clone().add(dir.clone().multiplyScalar(reach)).add(V(0, -0.02, 0));
  const SL = P.sh[1].getWorldPosition(V(0, 0, 0));
  const hL = o.left ?? SL.clone().add(V(0.04, -0.52, 0.06).applyAxisAngle(UP, yaw));
  const pose = Object.assign({}, base, { hands: [hR, hL], poles: [V(-0.5, -1, -0.2).applyAxisAngle(UP, yaw), V(0.5, -1, -0.3).applyAxisAngle(UP, yaw)],
    palm: [V(1, 0, 0).applyAxisAngle(UP, yaw), o.leftPalm ?? V(-1, 0, 0.2).applyAxisAngle(UP, yaw)], handMode: ["fist", o.leftMode ?? "open"] });
  apply(P, pose);
  // the dryer: grip centre in the fist, nozzle along the forearm, handle along the fist's curl axis
  const A = P.arms[0];
  const hx = A.dir.clone().cross(A.n).normalize();                  // the curl axis (≈ world up for a level forearm)
  const up = hx.y < 0 ? hx.negate() : hx;
  const fwd = A.dir.clone().sub(up.clone().multiplyScalar(A.dir.dot(up))).normalize();
  const grip = A.hand.localToWorld(V(0, 0.072, 0.026));
  const dr = makeDryer(o.dryer ?? 0x1c1c1f, o.dryerO || {}); dr.scale.setScalar(o.dryerScale ?? 1.15);
  dr.position.copy(grip);
  dr.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(up.clone().cross(fwd).normalize(), up, fwd));
  glove(P, 0, o.glove ?? 0x161618); glove(P, 1, o.glove ?? 0x161618);
  if (!o.noMask) maskify(P, o.mask || {});
  if (o.hoodie !== false) hoodie(P, o.look?.shirt ?? 0x202226);
  return { P, dryer: dr, pose };
}

/* a barber cape: a cone from the neck to below the knees, with a white neck strip */
export function cape(P, color = 0x111113) {
  const g = new THREE.Group(); P.torso.add(g);
  const c = mesh(new THREE.CylinderGeometry(0.1, 0.5, 0.95, 20, 1, false), M(color, { side: THREE.DoubleSide, roughness: 0.6 }), g, 0, 0.04, 0.2); c.scale.z = 1.3; c.rotation.x = 0.38;
  P.legs.forEach((l) => (l.th.visible = false));
  mesh(new THREE.CylinderGeometry(0.075, 0.08, 0.035, 14), M(0xf2efe6), g, 0, 0.5, 0.0);
  return g;
}

/* fuller limbs than the kit default (the owner disliked thin capsule bodies): sleeves and trouser legs a size up */
export function thicken(P, k = 1.3) { P.arms.forEach((a) => { a.ua.scale.set(k, 1, k); a.fa.scale.set(k * 0.95, 1, k * 0.95); }); P.legs.forEach((l) => { l.th.scale.set(1.15, 1, 1.15); l.sh.scale.set(1.1, 1, 1.1); }); P.chest.userData.k = k; }

/* a hoodie over the rig's chest: hem band over the hips (no bare pelvis capsule), a kangaroo pocket, the hood bunched behind the neck */
export function hoodie(P, color) {
  const m = M(color, { roughness: 0.85 }), d = M(new THREE.Color(color).multiplyScalar(0.75).getHex(), { roughness: 0.9 });
  const hem = mesh(new THREE.CylinderGeometry(0.19, 0.185, 0.16, 16), m, P.torso, 0, 0.05, 0); hem.scale.z = 0.72;
  mesh(new THREE.CylinderGeometry(0.188, 0.188, 0.035, 16), d, P.torso, 0, -0.02, 0).scale.z = 0.73;
  const pk = mesh(new THREE.BoxGeometry(0.2, 0.1, 0.02), d, P.torso, 0, 0.12, 0.135); pk.rotation.x = -0.12;
  const hood = mesh(new THREE.TorusGeometry(0.085, 0.035, 8, 16), m, P.torso, 0, 0.5, -0.04); hood.rotation.x = Math.PI / 2 - 0.3; hood.scale.set(1.15, 1, 1);
}
