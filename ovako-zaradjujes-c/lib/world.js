/* The blocky toy world, rendered from film time only.

   renderAt(t) is a pure function of t: camera, lights, every character's pose and face, the phones and their
   screens are computed from window.Z (config.js) + window.Z.T (timing.js) and t. No clocks, no unseeded randomness.
   HyperFrames seeks it through "hf-seek" (the same pattern as off-the-clock-e/lib/room.js).

   Three sets live side by side in one scene: the narrator's corner (x = -8), the shop (x = 0), Mirza's living
   room (x = 10). Each shot renders one camera; a soft dissolve renders two and mixes them in the post pass.
   Characters: hierarchical hips → spine → head (face = a canvas texture on the head, so it always moves with it);
   arms and legs are boxes placed every frame by a 2-bone IK from shoulder/hip anchors to hand/foot targets. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const Z = window.Z, T = Z.T, c = T.cues, COL = Z.colors;
const W = 1080, H = 1920;

let resolveReady;
window.__hf = window.__hf || {};
window.__hf.buildReady = window.__hf.buildReady || {};
window.__hf.buildReady["blocky-world"] = new Promise((r) => (resolveReady = r));
try { await Promise.all(['800 80px "Plus Jakarta Sans"', '700 40px "Plus Jakarta Sans"'].map((f) => document.fonts.load(f))); } catch (e) { /* fallback */ }

/* ---------------- helpers ---------------- */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, p) => a + (b - a) * p;
const eio = (p) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2; };
const eo = (p) => 1 - (1 - clamp(p)) ** 3;
const sm = (p) => { p = clamp(p); return p * p * (3 - 2 * p); };
const backOut = (p, s = 1.5) => { p = clamp(p) - 1; return 1 + (s + 1) * p * p * p + s * p * p; };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const hex = (h) => new THREE.Color(h);

/* a keyed track: [[t, value, dur]], the value eases from the previous one to this one over [t, t + dur].
   Values are numbers or flat objects of numbers. A mood change is a take, never a snap. */
function track(keys, t) {
  let v = keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [k, val, d = 0.25] = keys[i];
    if (t <= k) break;
    const p = eio((t - k) / d);
    v = mix(v, val, p);
  }
  return v;
}
function mix(a, b, p) {
  if (typeof a === "number") return lerp(a, b, p);
  const o = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = lerp(a[k] ?? b[k], b[k] ?? a[k], p);
  return o;
}

/* ---------------- renderer, scene, post ---------------- */
const canvas = document.getElementById("world");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: "high-performance" });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = hex(COL.cream);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.55;

const camA = new THREE.PerspectiveCamera(36, W / H, 0.05, 60);
const camB = new THREE.PerspectiveCamera(36, W / H, 0.05, 60);
const mkRT = () => new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
const rtA = mkRT(), rtB = mkRT();

const post = new THREE.ShaderMaterial({
  uniforms: { tA: { value: rtA.texture }, tB: { value: rtB.texture }, mixv: { value: 0 }, expo: { value: 1.18 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
  fragmentShader: `
    uniform sampler2D tA, tB; uniform float mixv, expo; varying vec2 vUv;
    vec3 aces(vec3 c){ return (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14); }
    void main(){
      vec3 a = texture2D(tA, vUv).rgb, b = texture2D(tB, vUv).rgb;
      vec3 c = mix(a, b, mixv) * expo;
      c = aces(c);
      vec2 q = (vUv - .5) * vec2(1.0, 0.9);
      c *= 1. - .16 * smoothstep(.45, .95, length(q) * 1.3);
      c = pow(clamp(c, 0., 1.), vec3(1. / 2.2));
      gl_FragColor = vec4(c, 1.);
    }`,
  depthTest: false, depthWrite: false,
});
const postScene = new THREE.Scene();
postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post));
const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

/* lights: soft sky + one warm key with soft shadows (one light direction for the whole film) */
scene.add(new THREE.HemisphereLight(0xfff8ec, 0xd8cdb8, 1.25));
const key = new THREE.DirectionalLight(0xfff3e0, 2.4);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.radius = 6;
key.shadow.bias = -0.0004;
key.shadow.normalBias = 0.02;
Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.5, far: 20 });
scene.add(key, key.target);
const fill = new THREE.DirectionalLight(0xe8f4ff, 0.5);
scene.add(fill, fill.target);
function aimLights(cx) {
  key.position.set(cx - 2.6, 5.2, 4.2); key.target.position.set(cx, 0.8, -0.4);
  fill.position.set(cx + 4, 2.5, 3); fill.target.position.set(cx, 1, 0);
  key.target.updateMatrixWorld(); fill.target.updateMatrixWorld();
}

/* ---------------- materials + mesh helpers ---------------- */
const matCache = new Map();
function M(color, o = {}) {
  const k = color + JSON.stringify(o);
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0, ...o }));
  return matCache.get(k);
}
const geoCache = new Map();
function RB(w, h, d, r = 0.035) {
  const k = [w, h, d, r].join();
  if (!geoCache.has(k)) geoCache.set(k, new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001)));
  return geoCache.get(k);
}
function box(w, h, d, color, parent, x = 0, y = 0, z = 0, r, mo) {
  const m = new THREE.Mesh(RB(w, h, d, r), typeof color === "string" ? M(color, mo) : color);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  (parent || scene).add(m);
  return m;
}
function cyl(rt, rb, h, color, parent, x = 0, y = 0, z = 0, seg = 28) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), typeof color === "string" ? M(color) : color);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  (parent || scene).add(m);
  return m;
}
function canvasTex(w, h, draw) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  draw(cv.getContext("2d"), w, h);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  return tx;
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }

/* ================= characters ================= */
const LIMB = { ua: 0.3, fa: 0.33, th: 0.33, sh: 0.3 };
function makeChar(o) {
  const ch = { o };
  ch.root = new THREE.Group(); scene.add(ch.root);
  ch.hips = new THREE.Group(); ch.root.add(ch.hips);
  box(0.56, 0.2, 0.3, o.pants, ch.hips, 0, 0.02, 0, 0.05);             // pelvis
  ch.spine = new THREE.Group(); ch.spine.position.y = 0.08; ch.hips.add(ch.spine);
  ch.torso = box(0.58, 0.6, 0.32, o.shirt, ch.spine, 0, 0.3, 0, 0.06);
  if (o.apron) box(0.5, 0.64, 0.05, o.apron, ch.spine, 0, 0.24, 0.16, 0.02);
  if (o.jacketInner) box(0.16, 0.5, 0.04, o.jacketInner, ch.spine, 0, 0.33, 0.155, 0.015);
  if (o.cape) ch.cape = box(0.92, 0.72, 0.86, o.cape, ch.spine, 0, 0.26, 0.2, 0.12);
  ch.neck = new THREE.Group(); ch.neck.position.y = 0.6; ch.spine.add(ch.neck);
  ch.head = new THREE.Group(); ch.neck.add(ch.head);
  const HW = 0.5, HH = 0.48, HD = 0.46;
  ch.headMesh = box(HW, HH, HD, o.skin, ch.head, 0, HH / 2 + 0.02, 0, 0.07);
  // the face: a canvas texture on a plane just in front of the head's front face (parented: it moves with the head)
  const fs = o.faceRes || 256;
  ch.faceCv = document.createElement("canvas"); ch.faceCv.width = ch.faceCv.height = fs;
  ch.faceTex = new THREE.CanvasTexture(ch.faceCv); ch.faceTex.colorSpace = THREE.SRGBColorSpace; ch.faceTex.anisotropy = 8;
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.46), new THREE.MeshBasicMaterial({ map: ch.faceTex, transparent: true, depthWrite: false, toneMapped: false }));
  face.position.set(0, HH / 2 + 0.02, HD / 2 + 0.004); face.renderOrder = 2; ch.head.add(face);
  // hair (children of the head)
  o.hair && o.hair(ch.head, HW, HH, HD);
  // shoulder + hip anchors
  ch.shA = [V(-0.4, 0.5, 0), V(0.4, 0.5, 0)].map((p) => { const g = new THREE.Object3D(); g.position.copy(p); ch.spine.add(g); return g; });
  ch.hipA = [V(-0.14, 0.0, 0), V(0.14, 0.0, 0)].map((p) => { const g = new THREE.Object3D(); g.position.copy(p); ch.hips.add(g); return g; });
  // limbs: world-space boxes placed by IK each frame ([0] = right side of the character = screen left when facing us)
  ch.arms = [0, 1].map(() => ({
    ua: box(0.2, LIMB.ua + 0.08, 0.21, o.sleeve || o.shirt, null, 0, 0, 0, 0.05),
    fa: box(0.19, LIMB.fa - 0.06, 0.2, o.forearm || o.skin, null, 0, 0, 0, 0.05),
    hand: box(0.2, 0.17, 0.21, o.skin, null, 0, 0, 0, 0.05),
  }));
  ch.thumb = box(0.09, 0.14, 0.09, o.skin, null, 0, 0, 0, 0.03);   // left hand's thumb (thumbs-up), placed in world space
  ch.thumb.visible = false;
  ch.legs = [0, 1].map(() => ({
    th: box(0.25, LIMB.th + 0.06, 0.27, o.pants, null, 0, 0, 0, 0.05),
    sh: box(0.24, LIMB.sh, 0.26, o.pants, null, 0, 0, 0, 0.05),
    foot: box(0.26, 0.1, 0.36, o.shoes, null, 0, 0, 0, 0.04),
  }));
  ch.all = [ch.root, ...ch.arms.flatMap((a) => [a.ua, a.fa, a.hand]), ...ch.legs.flatMap((l) => [l.th, l.sh, l.foot])];
  return ch;
}

function ik(S, Tg, l1, l2, pole) {
  const d0 = Tg.clone().sub(S), d = clamp(d0.length(), 0.05, l1 + l2 - 0.002), dir = d0.normalize();
  const a = (l1 * l1 + d * d - l2 * l2) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const pd = pole.clone().sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
  const E = S.clone().add(dir.clone().multiplyScalar(a)).add(pd.multiplyScalar(h));
  return { E, T: S.clone().add(dir.multiplyScalar(d)) };
}
const _m = new THREE.Matrix4();
function orient(mesh, yDir, fwd) {         // local +Y along yDir, local +Z as close to fwd as possible
  const y = yDir.clone().normalize(), z = fwd.clone().sub(y.clone().multiplyScalar(fwd.dot(y))).normalize(), x = y.clone().cross(z);
  _m.makeBasis(x, y, z); mesh.quaternion.setFromRotationMatrix(_m);
}
function placeBone(mesh, A, B, fwd, over = 0) {
  const dir = B.clone().sub(A);
  mesh.position.copy(A).add(B).multiplyScalar(0.5).add(dir.clone().normalize().multiplyScalar(over));
  orient(mesh, dir, fwd);
}

/* pose: { x, y, z, ry, hipY, spX, spY, spZ, hdX, hdY, hdZ,
           hR:[x,y,z], hL:[x,y,z] (hand targets, character-local), fR:[x,y,z], fL:[x,y,z] (foot targets),
           seated (0/1 → knees forward) } */
function applyPose(ch, P) {
  ch.root.position.set(P.x, P.y || 0, P.z); ch.root.rotation.set(0, P.ry || 0, 0);
  ch.hips.position.y = P.hipY ?? 0.66;
  ch.hips.rotation.set(P.hpX || 0, 0, 0);
  ch.spine.rotation.set(P.spX || 0, P.spY || 0, P.spZ || 0);
  ch.head.rotation.set(P.hdX || 0, P.hdY || 0, P.hdZ || 0);
  ch.root.updateMatrixWorld(true);
  const fwd = V(0, 0, 1).applyQuaternion(ch.root.quaternion);
  const L2W = (p) => ch.root.localToWorld(V(p[0], p[1], p[2]));
  // arms
  [P.hR, P.hL].forEach((hp, i) => {
    const wv = i ? P.hLw : P.hRw;
    const S = ch.shA[i].getWorldPosition(V(0, 0, 0)), Tg = wv ? wv.clone() : L2W(hp), side = i ? 1 : -1;
    const pole = V(0, -0.6, -1).applyQuaternion(ch.root.quaternion).add(V(side * 0.4, 0, 0).applyQuaternion(ch.root.quaternion));
    const r = ik(S, Tg, LIMB.ua, LIMB.fa, pole), A = ch.arms[i];
    placeBone(A.ua, S, r.E, fwd); placeBone(A.fa, r.E, r.T, fwd, -0.03);
    A.hand.position.copy(r.T); orient(A.hand, r.T.clone().sub(r.E).negate(), fwd);
    A.end = r.T; A.dir = r.T.clone().sub(r.E).normalize();
  });
  // legs (knees point forward)
  [P.fR, P.fL].forEach((fp, i) => {
    const S = ch.hipA[i].getWorldPosition(V(0, 0, 0)), Tg = L2W(fp);
    const r = ik(S, Tg, LIMB.th, LIMB.sh, fwd.clone().add(V(0, 0.2, 0)));
    const Lg = ch.legs[i];
    placeBone(Lg.th, S, r.E, fwd); placeBone(Lg.sh, r.E, r.T, fwd, -0.02);
    Lg.foot.position.copy(r.T).add(V(0, -0.03, 0)).add(fwd.clone().multiplyScalar(0.06));
    orient(Lg.foot, UP, fwd);
  });
}

/* ---------------- faces ---------------- */
const INK = COL.ink;
function drawFace(ch, F) {
  const cv = ch.faceCv, g = cv.getContext("2d"), s = cv.width / 256;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(s, 0, 0, s, 0, 0);
  const o = ch.o, lx = (F.lookX || 0) * 9, ly = (F.lookY || 0) * 7;
  // cheeks
  g.fillStyle = "rgba(255,120,120,0.28)";
  [[62, 158], [194, 158]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 19, 12, 0, 0, Math.PI * 2); g.fill(); });
  // eyes
  const open = clamp(F.eye ?? 1, 0.06, 1.3), happy = clamp(F.happy || 0);
  [[86, 112, -1], [170, 112, 1]].forEach(([x, y, sd]) => {
    const ex = x + lx, ey = y + ly;
    if (happy > 0.5) {
      g.strokeStyle = INK; g.lineWidth = 11; g.lineCap = "round";
      g.beginPath(); g.arc(ex, ey + 8, 17, Math.PI * 1.12, Math.PI * 1.88); g.stroke();
    } else {
      const eh = 24 * open;
      g.fillStyle = INK; g.beginPath(); g.ellipse(ex, ey, 15 * (F.eyeW || 1), Math.max(2.5, eh), 0, 0, Math.PI * 2); g.fill();
      if (open > 0.4) { g.fillStyle = "#fff"; g.beginPath(); g.arc(ex + 5, ey - eh * 0.4, 5, 0, Math.PI * 2); g.fill(); }
      if (o.lashes && open > 0.3) {
        g.strokeStyle = INK; g.lineWidth = 6; g.lineCap = "round";
        g.beginPath(); g.moveTo(ex + sd * 12, ey - eh * 0.7); g.lineTo(ex + sd * 24, ey - eh * 0.7 - 10); g.stroke();
      }
    }
  });
  // brows: y up/down, tilt (+ = worried / surprised inner up, − = annoyed inner down)
  g.strokeStyle = o.browCol || INK; g.lineWidth = o.browW || 12; g.lineCap = "round";
  [[86, -1], [170, 1]].forEach(([x, sd]) => {
    const by = 70 - (F.brow || 0) * 13 + ly * 0.5, tilt = (F.tilt || 0) * 0.42;
    g.save(); g.translate(x + lx * 0.6, by); g.rotate(sd * tilt);
    g.beginPath(); g.moveTo(-22, 0); g.lineTo(22, 0); g.stroke(); g.restore();
  });
  // mouth
  const mx = 128 + lx * 0.4, my = 190, open2 = clamp(F.mouth || 0, 0, 1), wide = F.wide ?? 0.5, smile = F.smile || 0;
  const mw = 20 + wide * 22;
  if (open2 < 0.07) {
    g.strokeStyle = INK; g.lineWidth = 9; g.lineCap = "round";
    g.beginPath(); g.moveTo(mx - mw, my - smile * 8); g.quadraticCurveTo(mx, my + smile * 18, mx + mw, my - smile * 8); g.stroke();
  } else {
    const mh = 6 + open2 * 34, top = my - 4 - smile * 6;
    g.fillStyle = "#4a1a1d";
    g.beginPath(); g.moveTo(mx - mw, top);
    g.quadraticCurveTo(mx, top + smile * 10 - 2, mx + mw, top);
    g.quadraticCurveTo(mx + mw * 0.9, top + mh, mx, top + mh + smile * 6);
    g.quadraticCurveTo(mx - mw * 0.9, top + mh, mx - mw, top);
    g.closePath(); g.fill();
    g.save(); g.clip();
    g.fillStyle = "#f07a7f"; g.beginPath(); g.ellipse(mx, top + mh + 2, mw * 0.55, mh * 0.42, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#fff"; g.fillRect(mx - mw, top - 6, mw * 2, 9);
    g.restore();
    g.strokeStyle = INK; g.lineWidth = 6; g.lineJoin = "round";
    g.beginPath(); g.moveTo(mx - mw, top); g.quadraticCurveTo(mx, top + smile * 10 - 2, mx + mw, top);
    g.quadraticCurveTo(mx + mw * 0.9, top + mh, mx, top + mh + smile * 6); g.quadraticCurveTo(mx - mw * 0.9, top + mh, mx - mw, top); g.stroke();
  }
  // moustache (Kenan): sits over the top lip, moves with the mouth a little
  if (o.moustache) {
    g.fillStyle = INK;
    const yy = my - 20 - open2 * 3;
    [-1, 1].forEach((sd) => { g.beginPath(); g.ellipse(mx + sd * 20, yy, 24, 11, sd * -0.18, 0, Math.PI * 2); g.fill(); });
  }
  ch.faceTex.needsUpdate = true;
}

/* blinks at fixed times per character (seeded list, every ~2.2–3.4 s) */
function blinkAt(seed, t) {
  let k = 0.35 + (seed % 7) * 0.13;
  for (let i = 0; i < 12; i++) {
    const d = t - k;
    if (d >= 0 && d < 0.16) return 1 - Math.sin((d / 0.16) * Math.PI) * 0.95;
    k += 2.2 + ((Math.sin(seed * 31 + i * 17.3) + 1) / 2) * 1.2;
  }
  return 1;
}

/* the narrator's mouth from the voice's letter times (timing.js): vowels open, m/b/p close */
const VIS = { a: [1, 0.75], e: [0.6, 0.85], i: [0.38, 0.9], o: [0.8, 0.3], u: [0.55, 0.2], m: [0, 0.4], b: [0, 0.4], p: [0, 0.4], f: [0.12, 0.6], v: [0.12, 0.6], " ": [0.05, 0.5] };
function visAt(t) {
  for (const L of Object.values(T.lines)) {
    if (t < L.start - 0.03 || t > L.end) continue;
    const tx = L.text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    let i = 0; while (i + 1 < L.times.length && L.times[i + 1] <= t) i++;
    const ch = tx[i], v = VIS[ch] || (/[a-z]/.test(ch) ? [0.25, 0.55] : [0.05, 0.5]);
    const tail = seg(t, L.end - 0.12, L.end);
    return [v[0] * (1 - tail), v[1]];
  }
  return [0, 0.5];
}
function talk(t) {   // averaged over ~3 frames so the mouth reads, not flickers
  let o = 0, w = 0;
  for (const d of [-0.04, -0.02, 0, 0.02, 0.04]) { const v = visAt(t + d); o += v[0]; w += v[1]; }
  return [o / 5, w / 5];
}

/* ================= sets ================= */
const SET = { nar: -8, shop: 0, home: 10 };
function floorTex(a, b, n) {
  const tx = canvasTex(512, 512, (g, w) => { const s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? a : b; g.fillRect(i * s, j * s, s, s); } });
  tx.wrapS = tx.wrapT = THREE.RepeatWrapping; return tx;
}
function room(cx, wall, floorMat, wains) {
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(9, 8), floorMat); fl.rotation.x = -Math.PI / 2; fl.position.set(cx, 0, 1.5); fl.receiveShadow = true; scene.add(fl);
  const wl = new THREE.Mesh(new THREE.PlaneGeometry(9, 5), M(wall, { roughness: 0.9 })); wl.position.set(cx, 2.5, -1.45); wl.receiveShadow = true; scene.add(wl);
  if (wains) box(9, 0.9, 0.08, wains, null, cx, 0.45, -1.41, 0.02);
  box(9, 0.08, 0.06, COL.cream, null, cx, 0.92, -1.37, 0.02);
}

/* --- narrator corner (she stands in the shop's front, by the window) --- */
{
  const ft = floorTex("#2a2a2a", COL.cream, 8); ft.repeat.set(2, 2);
  room(SET.nar, COL.cream, new THREE.MeshStandardMaterial({ map: ft, roughness: 0.5 }), COL.mint);
  const X = SET.nar;
  // window behind her shoulder: lime frame, pale sky panes
  box(1.3, 1.25, 0.1, COL.lime, null, X - 0.55, 1.85, -1.38, 0.04);
  box(1.1, 1.05, 0.06, "#cfeef7", null, X - 0.55, 1.85, -1.33, 0.02, { roughness: 0.2 });
  box(0.06, 1.05, 0.08, COL.lime, null, X - 0.55, 1.85, -1.3, 0.02);
  box(1.1, 0.06, 0.08, COL.lime, null, X - 0.55, 1.85, -1.3, 0.02);
  // barber pole on the right
  const pt = canvasTex(256, 512, (g, w, h) => { for (let i = -4; i < 12; i++) { g.fillStyle = [COL.orange, COL.cream, INK][((i % 3) + 3) % 3]; g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64 - 96); g.lineTo(w, i * 64 - 32); g.lineTo(0, i * 64 + 64); g.fill(); } });
  pt.wrapS = pt.wrapT = THREE.RepeatWrapping;
  SET.pole = cyl(0.11, 0.11, 0.9, new THREE.MeshStandardMaterial({ map: pt, roughness: 0.25 }), null, X + 0.75, 1.95, -1.25);
  box(0.3, 0.1, 0.3, INK, null, X + 0.75, 2.45, -1.25, 0.03); box(0.3, 0.1, 0.3, INK, null, X + 0.75, 1.45, -1.25, 0.03);
  // a plant
  box(0.36, 0.4, 0.36, INK, null, X + 0.9, 0.2, -0.9, 0.05);
  [[0, 0.62, 0, 0.26], [-0.12, 0.85, 0.05, 0.2], [0.1, 0.95, -0.05, 0.18]].forEach(([x, y, z, s]) => box(s, s, s, "#3fae6a", null, X + 0.9 + x, y, -0.9 + z, 0.04));
}

/* --- the shop: chair, mirror, sign, station cart --- */
{
  const ft = floorTex("#2a2a2a", COL.cream, 8); ft.repeat.set(2, 2);
  room(SET.shop, COL.cream, new THREE.MeshStandardMaterial({ map: ft, roughness: 0.5 }), COL.mint);
  // mirror behind the chair
  box(1.15, 1.35, 0.08, INK, null, 0.0, 1.85, -1.38, 0.06);
  box(0.98, 1.18, 0.05, "#d6e7ea", null, 0.0, 1.85, -1.33, 0.04, { roughness: 0.08, metalness: 0.1 });
  // sign: BRKO BARBER
  const st = canvasTex(1024, 256, (g, w, h) => { g.fillStyle = COL.yellow; rr(g, 0, 0, w, h, 60); g.fill(); g.fillStyle = INK; g.font = '800 150px "Plus Jakarta Sans"'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(Z.shopSign, w / 2, h / 2 + 8); });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.375), new THREE.MeshStandardMaterial({ map: st, roughness: 0.5 }));
  sign.position.set(1.05, 2.72, -1.38); sign.scale.setScalar(0.8); scene.add(sign);
  box(1.25, 0.35, 0.05, INK, null, 1.05, 2.72, -1.42, 0.04);
  // barber chair (faces the camera)
  const CX = 0.0, CZ = -0.25;
  cyl(0.3, 0.36, 0.06, "#b8b8bc", null, CX, 0.03, CZ);
  cyl(0.07, 0.07, 0.36, "#c9c9cd", null, CX, 0.24, CZ);
  box(0.72, 0.14, 0.66, INK, null, CX, 0.46, CZ, 0.05);
  box(0.72, 0.86, 0.14, INK, null, CX, 0.88, CZ - 0.32, 0.05);
  box(0.5, 0.2, 0.12, INK, null, CX, 1.42, CZ - 0.32, 0.05);
  [-1, 1].forEach((sd) => box(0.1, 0.08, 0.56, INK, null, CX + sd * 0.42, 0.72, CZ + 0.02, 0.03));
  box(0.5, 0.06, 0.24, "#b8b8bc", null, CX, 0.12, CZ + 0.62, 0.02);  // footrest
  // station cart on Kenan's left (screen right)
  const KX0 = 1.22, KZ0 = -0.3;
  SET.cart = V(KX0, 0.92, KZ0);
  box(0.62, 0.84, 0.5, COL.accent, null, KX0, 0.47, KZ0, 0.05);
  box(0.68, 0.06, 0.56, COL.cream, null, KX0, 0.9, KZ0, 0.02);
  [[-0.2, -0.15], [0.2, -0.15], [-0.2, 0.15], [0.2, 0.15]].forEach(([x, z]) => cyl(0.04, 0.04, 0.06, INK, null, KX0 + x, 0.03, KZ0 + z));
  // spray bottle + comb on the cart
  cyl(0.055, 0.055, 0.2, COL.mint, null, KX0 + 0.2, 1.03, KZ0 - 0.14); box(0.06, 0.06, 0.09, INK, null, KX0 + 0.2, 1.15, KZ0 - 0.12, 0.015);
  box(0.2, 0.025, 0.05, INK, null, KX0 - 0.16, 0.945, KZ0 - 0.16, 0.01);
}

/* --- Mirza's living room: couch, lamp, rug, window --- */
{
  const ft = canvasTex(512, 512, (g, w) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#e6cca3" : "#ddc195"; g.fillRect(0, i * 64, w, 64); g.fillStyle = "rgba(0,0,0,0.08)"; g.fillRect(0, i * 64 + 62, w, 2); } });
  ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(2, 2);
  room(SET.home, "#FFEFC2", new THREE.MeshStandardMaterial({ map: ft, roughness: 0.6 }), null);
  const X = SET.home;
  // rug
  box(2.6, 0.02, 1.6, COL.orange, null, X, 0.01, 0.55, 0.01, { roughness: 0.9 });
  // couch (mint)
  const cm = "#56cfa3";
  box(2.2, 0.42, 0.9, cm, null, X, 0.25, -0.75, 0.08);
  box(2.2, 0.75, 0.25, cm, null, X, 0.75, -1.12, 0.08);
  [-1, 1].forEach((sd) => box(0.24, 0.62, 0.9, cm, null, X + sd * 1.1, 0.42, -0.75, 0.08));
  [-0.52, 0.52].forEach((x) => box(1.0, 0.12, 0.72, "#6ddbb2", null, X + x, 0.5, -0.7, 0.05));
  // window with lime frame
  box(1.2, 1.1, 0.1, COL.lime, null, X - 1.4, 2.0, -1.38, 0.04);
  box(1.0, 0.9, 0.06, "#cfeef7", null, X - 1.4, 2.0, -1.33, 0.02, { roughness: 0.2 });
  // picture frame
  box(0.8, 0.6, 0.06, INK, null, X + 0.55, 2.05, -1.4, 0.03);
  box(0.66, 0.46, 0.04, COL.yellow, null, X + 0.55, 2.05, -1.36, 0.02);
  // floor lamp
  cyl(0.18, 0.2, 0.05, INK, null, X + 1.55, 0.03, -0.9); cyl(0.025, 0.025, 1.5, INK, null, X + 1.55, 0.78, -0.9);
  box(0.42, 0.34, 0.42, COL.yellow, null, X + 1.55, 1.62, -0.9, 0.06);
  // plant
  box(0.34, 0.38, 0.34, COL.cream, null, X - 1.55, 0.19, -0.85, 0.05);
  [[0, 0.58, 0, 0.26], [-0.1, 0.8, 0.04, 0.2], [0.09, 0.92, -0.04, 0.17]].forEach(([x, y, z, s]) => box(s, s, s, "#3fae6a", null, X - 1.55 + x, y, -0.85 + z, 0.04));
}

/* ================= the cast ================= */
const hairBob = (col) => (h, HW, HH, HD) => {
  box(HW + 0.06, 0.12, HD + 0.06, col, h, 0, HH + 0.04, -0.01, 0.05);          // top
  box(HW + 0.06, HH + 0.04, 0.12, col, h, 0, HH / 2 + 0.04, -HD / 2 - 0.02, 0.05); // back
  [-1, 1].forEach((sd) => box(0.08, HH * 0.78, HD + 0.04, col, h, sd * (HW / 2 + 0.03), HH * 0.62, -0.02, 0.035)); // sides
  box(HW + 0.04, 0.11, 0.08, col, h, 0.04, HH - 0.01, HD / 2 + 0.02, 0.04);    // bangs
};
const hairShort = (col, flat) => (h, HW, HH, HD) => {
  box(HW + 0.04, flat ? 0.16 : 0.1, HD + 0.04, col, h, 0, HH + (flat ? 0.07 : 0.04), -0.01, 0.04);
  box(HW + 0.04, HH * 0.5, 0.08, col, h, 0, HH * 0.78, -HD / 2 - 0.01, 0.04);
  [-1, 1].forEach((sd) => box(0.05, 0.14, 0.2, col, h, sd * (HW / 2 + 0.015), HH * 0.8, -0.09, 0.02));
};

const nar = makeChar({ skin: "#E9A57C", shirt: COL.yellow, jacketInner: COL.cream, pants: INK, shoes: COL.cream, sleeve: COL.yellow, forearm: COL.yellow, hair: hairBob("#4a2f22"), lashes: true, faceRes: 512, browCol: "#4a2f22" });
const ken = makeChar({ skin: "#C17C50", shirt: COL.cream, apron: INK, pants: COL.accent, shoes: INK, sleeve: COL.cream, hair: hairShort(INK, true), moustache: true, faceRes: 512 });
const cli = makeChar({ skin: "#E2A07A", shirt: "#3d5a80", pants: "#3d5a80", shoes: INK, hair: hairShort("#7a5236"), cape: "#FFFFFF", browCol: "#7a5236" });
const mir = makeChar({ skin: "#A86B45", shirt: COL.orange, pants: INK, shoes: COL.cream, sleeve: COL.orange, forearm: COL.orange, hair: hairShort(INK), faceRes: 512 });
cli.arms.forEach((a) => [a.ua, a.fa, a.hand].forEach((m) => (m.visible = false)));   // under the cape

/* props: phones (one in Kenan's hand → on the cart, one in Mirza's hand), clippers */
function makePhone() {
  const g = new THREE.Group(); scene.add(g);
  box(0.12, 0.23, 0.018, INK, g, 0, 0, 0, 0.012);
  const cv = document.createElement("canvas"); cv.width = 256; cv.height = 512;
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.106, 0.214), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false }));
  scr.position.z = 0.0095; g.add(scr);
  return { g, cv, tx, scr };
}
function drawScreen(P, mode, k) {   // mode: "chat" | "lock"; k = 0..1 the notification card on it
  const g = P.cv.getContext("2d"), w = 256, h = 512;
  g.fillStyle = "#141414"; g.fillRect(0, 0, w, h);
  if (mode === "chat") {
    [[20, 120, 150, "#fff"], [86, 190, 150, COL.cream], [20, 260, 170, "#fff"], [20, 330, 120, "#fff"]].forEach(([x, y, ww, col], i) => { g.fillStyle = i === 1 ? "#3a3a3a" : col; rr(g, x, y, ww, 50, 18); g.fill(); });
  } else {
    g.fillStyle = "rgba(242,239,230,0.85)"; g.font = '800 64px "Plus Jakarta Sans"'; g.textAlign = "center"; g.fillText("16:44", w / 2, 120);
    if (k > 0) {
      g.globalAlpha = clamp(k * 1.5); g.fillStyle = COL.cream; rr(g, 16, 170 + (1 - eo(k)) * 30, 224, 86, 22); g.fill();
      g.fillStyle = INK; rr(g, 30, 186 + (1 - eo(k)) * 30, 54, 54, 14); g.fill();
      g.fillStyle = "rgba(20,20,20,0.75)"; rr(g, 96, 192 + (1 - eo(k)) * 30, 120, 14, 7); g.fill(); rr(g, 96, 218 + (1 - eo(k)) * 30, 90, 12, 6); g.fill();
      g.globalAlpha = 1;
    }
  }
  P.tx.needsUpdate = true;
}
const phK = makePhone(), phM = makePhone();
const clip = new THREE.Group(); scene.add(clip);
box(0.08, 0.2, 0.06, INK, clip, 0, 0, 0, 0.025); box(0.085, 0.03, 0.065, "#c9c9cd", clip, 0, 0.11, 0, 0.01);
// the "power-up" ring: one soft cream ring that spreads from the phone and dissolves
const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 64), new THREE.MeshBasicMaterial({ color: COL.yellow, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
ring.rotation.x = -Math.PI / 2; scene.add(ring);

/* ================= the film: who does what, when ================= */
const PL = { x: 0, z: 0, ry: 0, hipY: 0.66, spX: 0, spY: 0, spZ: 0, hdX: 0, hdY: 0, hdZ: 0 };
const pose = (o) => Object.assign({}, PL, o);
const arr = (a) => ({ 0: a[0], 1: a[1], 2: a[2] });
const unarr = (o) => [o[0], o[1], o[2]];
// tracks over hand targets need arrays → objects; small wrapper
function trackV(keys, t) { return unarr(track(keys.map(([k, v, d]) => [k, arr(v), d]), t)); }

/* --- the narrator (x = -8): close-up, talking to the lens; on the line's end she turns and points to her side --- */
function narAt(t) {
  const X = SET.nar, g0 = c.gesture;
  const turn = eio(seg(t, g0, g0 + 0.4));
  const [mo, wi] = talk(t);
  const beat = Math.sin(t * 7.3) * 0.5 + Math.sin(t * 4.1) * 0.5;
  const P = pose({
    x: X, z: 0, hipY: 0.66 + 0.006 * Math.sin(t * 2.2),
    spY: lerp(0.04 * Math.sin(t * 1.3), 0.22, turn), spZ: 0.02 * Math.sin(t * 1.7),
    hdX: -0.04 + 0.05 * mo * 0.6 + 0.02 * Math.sin(t * 5.1) - 0.05 * eio(seg(t, c.vise - 0.05, c.vise + 0.2)) * (1 - turn),
    hdY: lerp(0.03 * Math.sin(t * 1.9), 0.28, turn), hdZ: lerp(0.05 + 0.025 * Math.sin(t * 2.6), -0.04, turn),
    hR: trackV([[0, [-0.2, 0.98, 0.34]], [c.hookWords[1], [-0.24, 1.08, 0.38], 0.25], [c.hookWords[2], [-0.16, 1.02, 0.36], 0.25], [g0, [-0.24, 0.98, 0.3], 0.4]], t),
    hL: trackV([[0, [0.22, 0.95, 0.3]], [c.hookWords[2], [0.26, 1.06, 0.36], 0.25], [g0, [0.78, 1.42, 0.3], 0.38]], t),
    fR: [-0.15, 0.06, 0.04], fL: [0.15, 0.06, 0.04],
  });
  P.hR[1] += 0.015 * beat; P.hL[1] += 0.015 * beat * (1 - turn);
  applyPose(nar, P);
  const vis = eio(seg(t, c.vise - 0.1, c.vise + 0.15));
  drawFace(nar, {
    eye: blinkAt(6, t) * (1 + 0.15 * vis), lookX: lerp(0, 0.9, turn), lookY: 0,
    brow: 0.35 + 0.75 * vis * (1 - turn * 0.5), tilt: 0.15 + 0.2 * vis,
    mouth: mo * 0.95, wide: wi, smile: 0.55 + 0.25 * vis,
  });
}

/* --- the shop: Kenan + the client in the chair. BEFORE: phone buzzing, he types; AFTER: phone on the cart, cutting --- */
const KX = 0.86, KZ = -0.55;
function shopAt(t) {
  const f0 = c.flip, f1 = c.flipE, after = eio(seg(t, f0 + 0.25, f1 + 0.15));
  const place = eio(seg(t, f0, f0 + 0.45));                 // the phone travels to the cart
  const rel = f0 + 0.45;                                    // released on the cart
  const typing = t < f0 ? 1 : 1 - seg(t, f0, f0 + 0.15);
  const bz = c.buzz, buzzK = t >= bz && t < bz + 0.5 ? (1 - (t - bz) / 0.5) : 0;
  const cutOsc = Math.sin((t - f1) * 15) * after;
  const onCart = V(SET.cart.x - 0.06, SET.cart.y + 0.04, SET.cart.z + 0.1);
  const ry = lerp(-0.1, -0.42, after);
  // world targets: the phone spot on the cart (left hand), the side of the client's head (right hand, clippers)
  const rootQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0));
  const toW = (p) => V(p[0], p[1], p[2]).applyQuaternion(rootQ).add(V(KX, 0, KZ));
  const hLchest = toW([0.06, 1.12, 0.36]), hLcart = onCart.clone().add(V(0, 0.07, -0.02)), hLrest = toW([0.4, 0.8, 0.1]);
  const hL = hLchest.clone().lerp(hLcart, eio(seg(t, f0, rel))).lerp(hLrest, eio(seg(t, rel + 0.05, rel + 0.45)));
  const hRdown = toW([-0.36, 0.72, 0.08]), hRcut = V(0.4, 1.4, -0.16);
  const hR = hRdown.clone().lerp(hRcut, eio(seg(t, f0 + 0.3, f0 + 0.7)));
  const P = pose({
    x: KX, z: KZ, ry,
    hipY: 0.66 + 0.006 * Math.sin(t * 2.4),
    spX: lerp(0.1, 0.08, after), spY: 0,
    hdX: lerp(0.42 + 0.03 * Math.sin(t * 9) * typing, 0.2, eio(seg(t, f0 + 0.3, f0 + 0.7))),
    hdY: lerp(0, 0.4, place) * (1 - eio(seg(t, f0 + 0.45, f0 + 0.8))) - 0.12 * after,
    hdZ: 0.06 * after,
    hLw: hL, hRw: hR,
    fR: [-0.15, 0.06, 0.04], fL: [0.15, 0.06, 0.04],
  });
  P.hLw.x += 0.006 * Math.sin(t * 31) * typing; P.hLw.y += 0.01 * Math.sin(t * 23) * typing;
  P.hRw.y += 0.025 * cutOsc; P.hRw.z += 0.012 * Math.sin((t - f1) * 11) * after;
  applyPose(ken, P);
  // the phone: in his left hand (screen toward his face) → flat on the cart (screen up)
  const hand = ken.arms[1].end, fwd = V(0, 0, 1).applyQuaternion(ken.root.quaternion);
  const inHand = hand.clone().add(V(0, 0.08, 0)).add(fwd.clone().multiplyScalar(0.06));
  const qHand = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(V(0, 0, 0), fwd.clone().multiplyScalar(-1).add(V(0, -0.9, 0)), UP));
  qHand.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI, 0)));
  const qCart = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0.35));
  if (t < f0) { phK.g.position.copy(inHand); phK.g.quaternion.copy(qHand); }
  else if (t < rel) { phK.g.position.copy(inHand); phK.g.quaternion.copy(qHand).slerp(qCart, place); }
  else { phK.g.position.copy(onCart); phK.g.quaternion.copy(qCart); }
  if (t >= f0 && t < rel) phK.g.position.lerp(onCart, sm(seg(t, rel - 0.2, rel)));
  phK.g.position.x += 0.008 * buzzK * Math.sin(t * 190); phK.g.position.y += 0.005 * buzzK * Math.sin(t * 150);
  const lit = eo(seg(t, c.push1 - 0.05, c.push1 + 0.35));
  drawScreen(phK, t < f0 + 0.2 ? "chat" : "lock", lit);
  phK.scr.material.color.setScalar(t < f0 + 0.2 ? 1 : 0.45 + 0.55 * lit);
  // the ring spreads once from the lit phone
  const rk = seg(t, c.push1, c.push1 + 0.7);
  ring.visible = rk > 0 && rk < 1 && t < c.x2e;
  ring.position.copy(onCart).add(V(0, 0.01, 0)); ring.scale.setScalar(0.06 + 0.32 * eo(rk)); ring.material.opacity = 0.85 * (1 - rk);
  // clippers in his right hand
  const rh = ken.arms[0];
  clip.position.copy(rh.end).add(rh.dir.clone().multiplyScalar(0.12));
  orient(clip, rh.dir, fwd);
  // the client: seated, cape on; annoyed while he types, pleased once he cuts
  const CX = 0.0, CZ = -0.25;
  applyPose(cli, pose({ x: CX, z: CZ - 0.02, hipY: 0.55, spX: -0.04, hdX: lerp(-0.02, 0.06, after) + 0.012 * Math.sin(t * 2), hdY: lerp(0.32, 0.0, after), hdZ: lerp(0.06, -0.08, after),
    hR: [-0.2, 0.7, 0.3], hL: [0.2, 0.7, 0.3], fR: [-0.13, 0.07, 0.68], fL: [0.13, 0.07, 0.68] }));
  // his foot taps while he waits
  const tap = t < f0 ? Math.max(0, Math.sin(t * 13)) * 0.04 : 0;
  cli.legs[1].foot.position.y += tap; cli.legs[1].foot.rotation.x -= tap * 3;
  const ann = 1 - after;
  drawFace(cli, { eye: blinkAt(5, t) * lerp(0.62, 0.0, eio(seg(t, f1, f1 + 0.3))) + (1 - ann) * 0.05, happy: eio(seg(t, f1, f1 + 0.3)), lookX: lerp(0.8, 0, after), lookY: lerp(-0.2, 0, after),
    brow: lerp(-0.35, 0.25, after), tilt: lerp(-1, 0.1, after), mouth: 0, wide: lerp(0.35, 0.6, after), smile: lerp(-0.55, 0.85, after) });
  drawFace(ken, { eye: blinkAt(2, t) * lerp(0.9, 0.95, after), lookX: lerp(0.0, -0.45, after), lookY: lerp(0.9, 0.3, after),
    brow: lerp(0.35, 0.1, after), tilt: lerp(0.6, 0, after), mouth: lerp(0, 0.18, after), wide: 0.8, smile: lerp(-0.2, 1, after) });
}

/* --- Mirza on the couch: relaxed with his phone; the reminder lights it up; "oh right" → thumbs up --- */
function homeAt(t) {
  const X = SET.home, p2 = c.push2, oh = c.ohRight, th = c.thumb;
  const look = eio(seg(t, oh, oh + 0.3)), thumbK = eio(seg(t, th - 0.1, th + 0.3));
  const P = pose({
    x: X - 0.05, z: -0.72, hipY: 0.56, spX: -0.12 + 0.08 * look, spZ: 0.03,
    hdX: lerp(0.38, -0.02, look) + 0.015 * Math.sin(t * 2.1), hdY: lerp(-0.05, 0.0, look), hdZ: lerp(0.05, 0.1 * thumbK, look),
    hR: trackV([[0, [-0.12, 1.02, 0.42]], [oh, [-0.18, 0.96, 0.44], 0.35]], t),
    hL: trackV([[0, [0.26, 0.62, 0.42]], [th - 0.1, [0.4, 1.12, 0.62], 0.35]], t),
    fR: [-0.16, 0.06, 0.78], fL: [0.17, 0.06, 0.82],
  });
  P.hL[1] += 0.015 * Math.sin((t - th) * 9) * Math.exp(-Math.max(0, t - th - 0.3) * 4) * thumbK;
  applyPose(mir, P);
  mir.thumb.visible = thumbK > 0.02;
  mir.thumb.position.copy(mir.arms[1].end).add(V(-0.07, 0.05 + 0.1 * eo(seg(t, th, th + 0.25)), 0.03));
  mir.thumb.rotation.set(0, 0, 0.28);   // on the fist's inner top edge, leaning in: reads as a thumb
  // phone in his right hand, screen toward his face (tilted so we see part of it)
  const fwd = V(0, 0, 1), rh = mir.arms[0].end;
  phM.g.position.copy(rh).add(V(0.02, 0.1, 0.05));
  phM.g.quaternion.setFromEuler(new THREE.Euler(-0.55, 0.35, 0));
  const bz = p2, buzzK = t >= bz && t < bz + 0.45 ? (1 - (t - bz) / 0.45) : 0;
  phM.g.position.x += 0.006 * buzzK * Math.sin(t * 190);
  const lit = eo(seg(t, p2 - 0.05, p2 + 0.35));
  drawScreen(phM, "lock", lit);
  phM.scr.material.color.setScalar(0.55 + 0.45 * lit);
  const surprise = eio(seg(t, oh, oh + 0.22)) * (1 - eio(seg(t, th - 0.05, th + 0.25)));
  drawFace(mir, {
    eye: blinkAt(9, t) * (0.8 + 0.4 * surprise), lookX: lerp(-0.25, 0, look), lookY: lerp(0.9, 0, look),
    brow: lerp(0, 0.9, surprise) + 0.25 * thumbK, tilt: 0.3 * surprise, happy: thumbK > 0.5 ? 1 : 0,
    mouth: lerp(0, 0.55, surprise) + 0.35 * thumbK, wide: lerp(0.5, 0.2, surprise) + 0.6 * thumbK, smile: lerp(0.15, 0, surprise) + 0.9 * thumbK,
  });
}

/* ================= cameras ================= */
function camNar(t) {
  const p = eio(seg(t, 0, c.x1e));
  const pos = V(SET.nar, 1.42, lerp(2.6, 2.38, p)), look = V(SET.nar, 1.27, 0);
  return { pos, look, fov: 36, cx: SET.nar };
}
function camShop(t) {
  const p = eio(seg(t, c.x1, c.x2e));
  const pos = V(lerp(0.56, 0.62, p), lerp(1.86, 1.82, p), lerp(5.3, 4.85, p));
  const look = V(lerp(0.56, 0.62, p), 1.24, -0.2);
  return { pos, look, fov: 36, cx: SET.shop };
}
function camHome(t) {
  const p = eio(seg(t, c.x2, c.brand + 0.4));
  const pos = V(SET.home, 1.52, lerp(3.75, 3.4, p)), look = V(SET.home, 1.2, -0.6);
  return { pos, look, fov: 36, cx: SET.home };
}
function setCam(cam, C) { cam.position.copy(C.pos); cam.fov = C.fov; cam.lookAt(C.look); cam.updateProjectionMatrix(); }
function shot(t) { return t < c.x1 ? camNar : t < c.x2 ? camShop : camHome; }

/* ================= render ================= */
function renderAt(t) {
  t = Math.max(0, t);
  SET.pole.material.map.offset.y = -t * 0.6;
  // everyone is posed from t (only the visible ones matter, but posing all keeps every frame independent)
  narAt(t); shopAt(t); homeAt(t);
  // a dissolve renders both shots and mixes them
  let A = shot(t), B = null, k = 0;
  if (t >= c.x1 && t < c.x1e) { A = camNar; B = camShop; k = sm(seg(t, c.x1, c.x1e)); }
  else if (t >= c.x2 && t < c.x2e) { A = camShop; B = camHome; k = sm(seg(t, c.x2, c.x2e)); }
  const CA = A(t); setCam(camA, CA); aimLights(CA.cx);
  renderer.setRenderTarget(rtA); renderer.render(scene, camA);
  if (B) { const CB = B(t); setCam(camB, CB); aimLights(CB.cx); renderer.setRenderTarget(rtB); renderer.render(scene, camB); }
  post.uniforms.mixv.value = B ? k : 0;
  renderer.setRenderTarget(null); renderer.render(postScene, postCam);
}

renderer.compile(scene, camA);
renderAt(window.__hfThreeTime || 0);
resolveReady();
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__worldRender = renderAt;
