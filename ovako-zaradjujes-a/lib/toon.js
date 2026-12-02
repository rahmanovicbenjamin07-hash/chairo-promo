/* The toon world: Three.js, cel shading (3 flat bands, halftone dots in the darkest band) + screen-space ink
   outlines (inverted hull, constant pixel width). renderAt(t) is a pure function of film time t: every pose, the
   camera, the panel wipes and the DOM anchors are computed from window.Z (config.js) + window.Z.T (timing.js).
   No clocks, no unseeded randomness. HyperFrames' three adapter seeks it via "hf-seek".

   Places (one world): the narrator at x = NX (hook), Brko Barber at x = 0 (before / after), Mirza's living room at
   x = HX. A panel wipe renders two states in one frame with the scissor (old on the right, new from the left). */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const Z = window.Z, T = Z.T, C = T.cues;
const W = 1080, H = 1920;
THREE.ColorManagement.enabled = false; // brand hex values go to the screen unchanged

let resolveReady;
window.__hf = window.__hf || {};
window.__hf.buildReady = window.__hf.buildReady || {};
window.__hf.buildReady["toon"] = new Promise((r) => (resolveReady = r));
try { await Promise.all(['800 40px "Plus Jakarta Sans"', '700 30px "Plus Jakarta Sans"', '600 30px "Plus Jakarta Sans"'].map((f) => document.fonts.load(f))); } catch (e) { /* fallback */ }

/* ---------------- helpers ---------------- */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, p) => a + (b - a) * p;
const sm = (p) => { p = clamp(p); return p * p * (3 - 2 * p); };
const eio = (p) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2; };
const eo = (p) => 1 - (1 - clamp(p)) ** 3;
const bump = (t, a, up, hold, down) => Math.min(sm(seg(t, a, a + up)), 1 - sm(seg(t, a + up + hold, a + up + hold + down)));
const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* ---------------- palette ---------------- */
const P = {
  ink: "#141414", deep: "#0b0b0b", cream: "#F2EFE6", accent: "#515151", warm: Z.warm || "#E8C46A",
  wall: "#EDE8DC", floor: "#D8D2C4", mirror: "#DCDDD6", metal: "#C9C6BD", mouth: "#4A1D1D", tongue: "#C9655A",
  skinN: "#EDBE9C", skinK: "#D69E78", skinC: "#E8C0A2", skinM: "#C88C66", hairN: "#2A211D", hairK: "#1F1B19", hairC: "#4A3A30", hairM: "#231C18",
};

/* ---------------- renderer ---------------- */
const canvas = document.getElementById("toon");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.setClearColor(P.cream, 1);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(30, W / H, 0.1, 80);

/* ---------------- materials: cel + outline ---------------- */
const LIGHT = V(-0.55, 0.75, 0.62).normalize();
const toonVS = `varying vec3 vN; void main(){ vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const toonFS = `
  uniform vec3 uC; uniform vec3 uL; uniform float uHT; uniform float uGain;
  varying vec3 vN;
  void main(){
    float d = dot(normalize(vN), uL);
    float w = fwidth(d) * 1.2;
    float b1 = smoothstep(0.22 - w, 0.22 + w, d), b2 = smoothstep(-0.28 - w, -0.28 + w, d);
    float b = mix(0.66, mix(0.83, 1.0, b1), b2);
    vec3 c = uC * b * vec3(0.98, 0.97, 1.0) + uC * (1.0 - b) * vec3(-0.02, -0.01, 0.04);
    // halftone dots in the darkest band (screen space, 45 degree grid)
    vec2 p = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / 11.0;
    float dm = 1.0 - smoothstep(0.24, 0.3, length(fract(p) - 0.5));
    c *= 1.0 - 0.2 * dm * uHT * (1.0 - b2);
    gl_FragColor = vec4(c * uGain, 1.0);
  }`;
const matCache = new Map();
function toon(hex, ht = 1) {
  const k = hex + ht; if (matCache.has(k)) return matCache.get(k);
  const m = new THREE.ShaderMaterial({ uniforms: { uC: { value: new THREE.Color(hex) }, uL: { value: LIGHT }, uHT: { value: ht }, uGain: { value: 1 } }, vertexShader: toonVS, fragmentShader: toonFS });
  matCache.set(k, m); return m;
}
const outlineVS = `uniform float uW; void main(){
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vec3 nv = normalize(normalMatrix * normal);
  vec2 n2 = (projectionMatrix * vec4(nv, 0.0)).xy;
  float l = length(n2); n2 = l > 1e-5 ? n2 / l : vec2(0.0);
  clip.xy += n2 * uW * 2.0 / vec2(${W}.0, ${H}.0) * clip.w;
  gl_Position = clip; }`;
const olCache = new Map();
function outlineMat(px) {
  if (olCache.has(px)) return olCache.get(px);
  const m = new THREE.ShaderMaterial({ uniforms: { uW: { value: px } }, vertexShader: outlineVS, fragmentShader: `void main(){ gl_FragColor = vec4(${[0x14, 0x14, 0x14].map((v) => (v / 255).toFixed(4)).join(",")}, 1.0); }`, side: THREE.BackSide });
  olCache.set(px, m); return m;
}
// a cel-shaded mesh with its ink outline as a child (same geometry, so it follows every transform)
function mk(geo, hex, o = {}) {
  const m = new THREE.Mesh(geo, o.mat || toon(hex, o.ht ?? 1));
  if (o.ol !== 0) m.add(new THREE.Mesh(geo, outlineMat(o.ol ?? 6)));
  if (o.p) m.position.set(...o.p);
  if (o.s) m.scale.set(...o.s);
  if (o.r) m.rotation.set(...o.r);
  if (o.parent) o.parent.add(m);
  return m;
}
const G = {
  sph: (r, w = 40, h = 28) => new THREE.SphereGeometry(r, w, h),
  cap: (r, l) => new THREE.CapsuleGeometry(r, l, 8, 20),
  box: (x, y, z, r) => new RoundedBoxGeometry(x, y, z, 4, r ?? Math.min(x, y, z) * 0.25),
  torus: (R, r, arc) => new THREE.TorusGeometry(R, r, 10, 36, arc ?? Math.PI * 2),
  lathe: (pts, n = 40) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), n),
};
const plane = (w, h, hex, ht = 1) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), toon(hex, ht));

/* ---------------- people: big heads, readable faces, two-bone arms ---------------- */
const HR = 0.42; // head radius
const onHead = (x, y, lift = 0) => V(x, y, Math.sqrt(Math.max(0, HR * HR - x * x - y * y)) * 0.96 + lift);
function person(o) {
  const root = new THREE.Group(); scene.add(root);
  const S = o.scale || 1; root.scale.setScalar(S);
  const body = new THREE.Group(); root.add(body);
  // torso + neck
  const torso = mk(G.cap(0.3, 0.34), o.top, { p: [0, o.hipY + 0.32, 0], s: [1, 1, 0.8], parent: body });
  if (o.apron) mk(G.box(0.5, 0.5, 0.06, 0.03), o.apron, { p: [0, o.hipY + 0.24, 0.22], parent: body, ol: 4 });
  if (o.collar) mk(G.torus(0.16, 0.05), o.collar, { p: [0, o.hipY + 0.66, 0.02], r: [Math.PI / 2 + 0.2, 0, 0], parent: body, ol: 4 });
  mk(G.cap(0.1, 0.12), o.skin, { p: [0, o.hipY + 0.7, 0], parent: body, ol: 4 });
  // head
  const head = new THREE.Group(); head.position.set(0, o.hipY + 1.08, 0); body.add(head);
  const skull = mk(G.sph(HR, 48, 36), o.skin, { s: [1, 0.96, 0.94], parent: head });
  [-1, 1].forEach((k) => mk(G.sph(0.085), o.skin, { p: [k * 0.4, -0.02, -0.02], s: [0.6, 1, 0.8], parent: head, ol: 4 }));
  mk(G.sph(0.06), o.skin, { p: [onHead(0, -0.06).x, -0.06, onHead(0, -0.06).z + 0.02], s: [1, 0.9, 0.9], parent: head, ol: 4 }); // nose
  const eyes = [-1, 1].map((k) => {
    const e = new THREE.Group(); const p = onHead(k * 0.15, 0.05); e.position.copy(p); head.add(e);
    e.rotation.y = k * 0.3;
    mk(G.sph(0.085), "#FFFFFF", { s: [0.9, 1.12, 0.45], parent: e, ol: 4 });
    const pupil = new THREE.Group(); pupil.position.z = 0.03; e.add(pupil);
    mk(G.sph(0.05), P.ink, { s: [1, 1.12, 0.5], parent: pupil, ol: 0 });
    mk(G.sph(0.016), "#FFFFFF", { p: [-0.016, 0.022, 0.025], parent: pupil, ol: 0, ht: 0 });
    return { e, pupil, k };
  });
  const brows = [-1, 1].map((k) => {
    const b = new THREE.Group(); const p = onHead(k * 0.16, 0.19, 0.01); b.position.copy(p); head.add(b);
    b.rotation.y = k * 0.3;
    mk(G.cap(0.026, 0.12), o.brow || P.ink, { r: [0, 0, Math.PI / 2], parent: b, ol: 0 });
    return { b, k, y0: p.y };
  });
  // mouth: an open ellipse (talking, "O"), a smile arc and a frown arc
  const mouth = new THREE.Group(); const mp = onHead(0, -0.19, 0.005); mouth.position.copy(mp); mouth.rotation.x = -0.35; head.add(mouth);
  const open = mk(G.sph(0.1), P.mouth, { s: [1, 0.6, 0.3], parent: mouth, ol: 4 });
  mk(G.sph(0.06), P.tongue, { p: [0, -0.04, 0.012], s: [1, 0.5, 0.3], parent: open, ol: 0, ht: 0 });
  const smile = mk(G.torus(0.085, 0.017, Math.PI), P.ink, { r: [0, 0, Math.PI], parent: mouth, ol: 0 });
  const frown = mk(G.torus(0.07, 0.017, Math.PI), P.ink, { p: [0, -0.05, 0], parent: mouth, ol: 0 });
  if (o.lips) open.material = toon(o.lips, 0);
  // hair (per style) and extras
  o.hair(head);
  // arms: segments placed each frame from a two-bone solve (root-local space)
  const arm = (k) => {
    const up = mk(G.cap(0.085, o.armA), o.sleeve || o.top, { parent: root, ol: 5 });
    const fore = mk(G.cap(0.075, o.armB), o.fore || o.sleeve || o.top, { parent: root, ol: 5 });
    const hand = new THREE.Group(); root.add(hand);
    const palm = mk(G.sph(0.1), o.skin, { s: [0.9, 1.05, 0.62], parent: hand, ol: 4 });
    const thumb = mk(G.cap(0.035, 0.07), o.skin, { parent: hand, ol: 4 });
    const finger = mk(G.cap(0.032, 0.1), o.skin, { p: [0, 0.14, 0.01], parent: hand, ol: 4 }); finger.visible = false; // pointing index
    return { k, up, fore, hand, palm, thumb, finger };
  };
  const arms = { R: arm(-1), L: arm(1) };
  return { o, root, body, torso, head, eyes, brows, mouth, open, smile, frown, arms, S };
}
const Y = V(0, 1, 0);
function place(mesh, a, b) { mesh.position.copy(a).add(b).multiplyScalar(0.5); mesh.quaternion.setFromUnitVectors(Y, b.clone().sub(a).normalize()); }
/* arm pose: side "R"/"L", target (root-local), pole (elbow direction), thumb (direction of the thumb), point (index out) */
function setArm(p, side, target, pole, thumb, opt = {}) {
  const A = p.arms[side], k = A.k, o = p.o;
  const S = V(k * 0.36, o.hipY + 0.6, 0).applyEuler(p.body.rotation).add(p.body.position);
  const a = o.armA + 0.04, b = o.armB + 0.04;
  let d = target.clone().sub(S), len = d.length();
  const maxL = a + b - 0.002; if (len > maxL) { d.setLength(maxL); len = maxL; }
  const T2 = S.clone().add(d), dir = d.clone().normalize();
  const x = (a * a - b * b + len * len) / (2 * len), h = Math.sqrt(Math.max(0, a * a - x * x));
  const pv = pole.clone().sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
  const E = S.clone().addScaledVector(dir, x).addScaledVector(pv, h);
  place(A.up, S, E); place(A.fore, E, T2);
  // hand basis: y along the forearm, z toward the thumb side
  const fy = T2.clone().sub(E).normalize();
  const tz = thumb.clone().sub(fy.clone().multiplyScalar(thumb.dot(fy))).normalize();
  const fx = new THREE.Vector3().crossVectors(fy, tz);
  A.hand.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(fx, fy, tz));
  A.hand.position.copy(T2).addScaledVector(fy, 0.07);
  // thumb: along the knuckles by default; thumbsUp = straight out of the fist along z
  if (opt.thumbsUp) { A.thumb.position.set(0, 0.0, 0.09); A.thumb.rotation.set(Math.PI / 2, 0, 0); A.thumb.scale.set(1.1, 1.3, 1.1); }
  else { A.thumb.position.set(0, 0.02, 0.07); A.thumb.rotation.set(0.5, 0, 0); A.thumb.scale.set(1, 1, 1); }
  A.finger.visible = !!opt.point;
  return { hand: A.hand, wrist: T2, dir: fy };
}
/* face: look (pupil offset, -1..1), blink 0..1, brow raise (+ up), brow angle (+ = angry: inner ends down), mouth */
function face(p, f) {
  p.eyes.forEach(({ e, pupil, k }) => {
    e.scale.set(1, Math.max(0.08, (1 - (f.blink || 0)) * (f.lid ?? 1)), 1);
    pupil.position.x = (f.lx || 0) * 0.03 - k * 0.0; pupil.position.y = (f.ly || 0) * 0.03;
  });
  p.brows.forEach(({ b, k, y0 }) => { b.position.y = y0 + (f.brow || 0) * 0.06; b.rotation.z = k * (f.angry || 0) * 0.45; });
  const open = f.open || 0, sml = f.smile || 0, frn = f.frown || 0;
  p.open.visible = open > 0.04;
  p.open.scale.set(0.75 + 0.35 * open * (f.wide ?? 1), 0.08 + 0.62 * open, 0.3);
  p.smile.visible = sml > 0.02 && open < 0.5; p.smile.scale.setScalar(Math.max(0.01, sml));
  p.frown.visible = frn > 0.02 && open < 0.3; p.frown.scale.setScalar(Math.max(0.01, frn));
}

/* hair styles */
const capGeo = (r, th) => new THREE.SphereGeometry(r, 48, 32, 0, Math.PI * 2, 0, th);
const hairCap = (h, col, r, th, tilt, y = 0) => mk(capGeo(r, th), col, { p: [0, y, 0], r: [-tilt, 0, 0], parent: h });
const hairNarrator = (h) => {
  hairCap(h, P.hairN, 0.465, Math.PI * 0.62, 0.62, 0.02);
  mk(G.cap(0.09, 0.4), P.hairN, { p: [0.03, 0.33, 0.24], r: [0.45, 0, Math.PI / 2 + 0.15], s: [1, 1, 0.8], parent: h, ol: 5 }); // fringe
  [-1, 1].forEach((k) => mk(G.cap(0.13, 0.42), P.hairN, { p: [k * 0.41, -0.12, -0.02], r: [0, 0, k * 0.12], parent: h, ol: 5 })); // bob sides
  [-1, 1].forEach((k) => mk(G.sph(0.05), P.warm, { p: [k * 0.42, -0.14, 0.06], parent: h, ol: 4 })); // earrings (the warm accent)
};
const hairKenan = (h) => {
  hairCap(h, P.hairK, 0.445, Math.PI * 0.42, 0.5, 0.02);
  mk(G.cap(0.1, 0.36), P.hairK, { p: [0.04, 0.4, 0.15], r: [0.5, 0, Math.PI / 2 - 0.1], parent: h, ol: 5 }); // quiff
  [-1, 1].forEach((k) => mk(G.cap(0.04, 0.1), P.hairK, { p: [k * 0.075, -0.125, onHead(0.07, -0.13).z + 0.04], r: [0, 0, k * (Math.PI / 2 - 0.35)], parent: h, ol: 3 })); // the brko
};
const hairClient = (h) => {
  hairCap(h, P.hairC, 0.45, Math.PI * 0.45, 0.5, 0.02);
  [[-0.2, 0.37], [0.05, 0.42], [0.27, 0.35]].forEach(([x, y], i) => mk(G.sph(0.11), P.hairC, { p: [x, y, 0.08], parent: h, ol: 5 }));
};
const hairMirza = (h) => {
  hairCap(h, P.hairM, 0.445, Math.PI * 0.42, 0.5, 0.02);
  [[-0.24, 0.34], [-0.08, 0.4], [0.09, 0.4], [0.25, 0.34]].forEach(([x, y]) => mk(G.sph(0.1), P.hairM, { p: [x, y, 0.1], parent: h, ol: 5 }));
};

/* ---------------- phone (generic, flat style, one clean bezel) ---------------- */
function screenTex(draw) {
  const cv = document.createElement("canvas"); cv.width = 360; cv.height = 740;
  const g = cv.getContext("2d"); draw(g, cv.width, cv.height);
  const tx = new THREE.CanvasTexture(cv); tx.anisotropy = 4; return tx;
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function lockScreen(g, w, h, notif) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#1d1d1d"); gr.addColorStop(1, "#0b0b0b"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = "#F2EFE6"; g.textAlign = "center"; g.font = '800 96px "Plus Jakarta Sans"'; g.fillText("16:44", w / 2, 200);
  g.font = '600 26px "Plus Jakarta Sans"'; g.globalAlpha = 0.6; g.fillText("petak, 23. oktobar", w / 2, 92); g.globalAlpha = 1;
  if (notif) {
    rr(g, 18, 290, w - 36, 150, 30); g.fillStyle = "#2a2a2a"; g.fill();
    rr(g, 36, 312, 48, 48, 12); g.fillStyle = "#F2EFE6"; g.fill();
    g.textAlign = "left"; g.fillStyle = "#F2EFE6"; g.font = '800 30px "Plus Jakarta Sans"'; g.fillText(notif.title, 98, 346);
    g.font = '600 22px "Plus Jakarta Sans"'; g.globalAlpha = 0.85;
    const words = notif.body.split(" "); let line = "", y = 395;
    words.forEach((wd) => { const tst = line ? line + " " + wd : wd; if (g.measureText(tst).width > w - 80) { g.fillText(line, 36, y); line = wd; y += 30; } else line = tst; });
    g.fillText(line, 36, y); g.globalAlpha = 1;
  }
}
const TX = {
  off: screenTex((g, w, h) => { g.fillStyle = "#0b0b0b"; g.fillRect(0, 0, w, h); }),
  lock: screenTex((g, w, h) => lockScreen(g, w, h, null)),
  push1: screenTex((g, w, h) => lockScreen(g, w, h, Z.push1)),
  push2: screenTex((g, w, h) => lockScreen(g, w, h, Z.push2)),
};
function phone(scale = 1) {
  const g = new THREE.Group(); scene.add(g); g.scale.setScalar(scale);
  const body = mk(G.box(0.36, 0.72, 0.05, 0.05), P.accent, { parent: g, ol: 5 });
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.66), new THREE.MeshBasicMaterial({ map: TX.off, color: 0xffffff }));
  scr.position.z = 0.0265; g.add(scr);
  const back = mk(G.box(0.1, 0.1, 0.012, 0.03), P.ink, { p: [-0.09, 0.24, -0.027], parent: g, ol: 3 }); // the camera bump
  return { g, scr, body, back };
}

/* ---------------- the places ---------------- */
const NX = -2.3, HX = 40;
// shop: back wall, floor, mirror, shelf, the narrator's comic burst on the same wall
{
  const wall = plane(16, 6, P.wall); wall.position.set(-1, 3, -1.3); scene.add(wall);
  const fl = plane(16, 8, P.floor); fl.rotation.x = -Math.PI / 2; fl.position.set(-1, 0, 2.5); scene.add(fl);
  const base = plane(16, 0.5, "#CFC8B8"); base.position.set(-1, 0.25, -1.29); scene.add(base);
  mk(G.box(1.5, 1.7, 0.08, 0.06), P.ink, { p: [-0.1, 1.95, -1.25] });
  mk(G.box(1.36, 1.56, 0.04, 0.05), P.mirror, { p: [-0.1, 1.95, -1.19], ol: 0 });
  mk(G.box(0.5, 0.06, 0.03, 0.01), "#FFFFFF", { p: [-0.4, 2.4, -1.16], r: [0, 0, 0.5], ol: 0, ht: 0 });
  mk(G.box(1.2, 0.08, 0.3, 0.03), P.accent, { p: [1.35, 2.25, -1.12] });
  [[0.95, 0.2, P.warm], [1.18, 0.28, P.cream], [1.42, 0.22, P.accent], [1.66, 0.3, P.warm]].forEach(([x, h2, col]) => mk(G.box(0.14, h2, 0.14, 0.05), col, { p: [x, 2.29 + h2 / 2, -1.1], ol: 4 }));
  // the narrator's backdrop: a warm comic burst behind her head
  const BX = NX - 0.15, BY = 1.75;
  const burst = new THREE.Mesh(new THREE.CircleGeometry(0.82, 64), toon(P.warm, 0)); burst.position.set(BX, BY, -1.27); scene.add(burst);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.82, 0.87, 64), new THREE.MeshBasicMaterial({ color: P.ink })); ring.position.set(BX, BY, -1.265); scene.add(ring);
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2 + 0.11, r1 = 0.95, r2 = 1.12; const ray = mk(G.box(0.05, r2 - r1, 0.01, 0.02), P.ink, { ol: 0 }); ray.position.set(BX + Math.cos(a) * (r1 + r2) / 2, BY + Math.sin(a) * (r1 + r2) / 2, -1.265); ray.rotation.z = a - Math.PI / 2; }
  // a door frame between the narrator and the shop (something passes while the camera travels)
  mk(G.box(0.14, 2.9, 0.14, 0.04), P.accent, { p: [-1.2, 1.45, -1.15] });
}
// the barber chair + the station (counter) with the phone dock
const chair = new THREE.Group(); scene.add(chair); chair.position.set(-0.35, 0, 0.35);
mk(G.lathe([[0, 0], [0.42, 0], [0.45, 0.04], [0.4, 0.08], [0, 0.08]]), P.ink, { parent: chair, ol: 4 });
mk(G.cap(0.07, 0.35), P.metal, { p: [0, 0.27, 0], parent: chair, ol: 4 });
mk(G.box(0.9, 1.0, 0.18, 0.08), P.ink, { p: [0, 1.0, -0.33], parent: chair }); // the back, peeking out around the cape
const counter = new THREE.Group(); scene.add(counter); counter.position.set(0.85, 0, 1.7);
mk(G.box(1.25, 0.78, 0.62, 0.06), P.accent, { p: [0, 0.39, 0], parent: counter });
mk(G.box(1.33, 0.08, 0.7, 0.03), P.ink, { p: [0, 0.8, 0], parent: counter });
mk(G.box(0.2, 0.24, 0.12, 0.04), P.cream, { p: [0.45, 0.96, -0.15], parent: counter, ol: 5 }); // a tub of pomade
mk(G.box(0.12, 0.3, 0.12, 0.04), P.warm, { p: [0.25, 0.99, -0.2], parent: counter, ol: 5 });
mk(G.box(0.3, 0.1, 0.2, 0.04), P.ink, { p: [-0.12, 0.88, 0.05], parent: counter, ol: 4 }); // the dock
const DOCK = { pos: V(0.72, 1.1, 1.75), rot: [-0.3, -0.12, 0] };
const dockPhone = phone(0.66); dockPhone.g.position.copy(DOCK.pos); dockPhone.g.rotation.set(...DOCK.rot);
const handPhone = phone(0.62);
const homePhone = phone(0.62);
// scissors (two blades + finger rings) and a comb
function scissors() {
  const g = new THREE.Group(); scene.add(g);
  const blades = [-1, 1].map((k) => { const b = new THREE.Group(); g.add(b); mk(G.box(0.035, 0.3, 0.012, 0.01), P.metal, { p: [0, 0.15, k * 0.008], parent: b, ol: 3 }); mk(G.torus(0.045, 0.014), P.ink, { p: [k * 0.03, -0.06, k * 0.008], parent: b, ol: 0 }); return b; });
  return { g, blades };
}
const sc = scissors();
const comb = mk(G.box(0.05, 0.28, 0.015, 0.008), P.ink, { ol: 3 });
// Mirza's living room
{
  const wall = plane(8, 6, "#E9E2D2"); wall.position.set(HX, 3, -1.4); scene.add(wall);
  const fl = plane(8, 6, "#CFC6B2"); fl.rotation.x = -Math.PI / 2; fl.position.set(HX, 0, 1.5); scene.add(fl);
  mk(G.box(1.2, 1.4, 0.08, 0.05), P.accent, { p: [HX + 1.1, 2.2, -1.35] });
  mk(G.box(1.04, 1.24, 0.04, 0.04), "#DDE3E6", { p: [HX + 1.1, 2.2, -1.3], ol: 0, ht: 0 });
  mk(G.box(0.06, 1.24, 0.03, 0.01), P.accent, { p: [HX + 1.1, 2.2, -1.27], ol: 0 });
  mk(G.cap(0.03, 1.4), P.ink, { p: [HX - 1.15, 0.75, -0.9] }); // lamp
  mk(G.lathe([[0.12, 0.42], [0.32, 0], [0, 0]]), P.warm, { p: [HX - 1.15, 1.45, -0.9], ol: 5 });
}
const couch = new THREE.Group(); scene.add(couch); couch.position.set(HX, 0, -0.35);
mk(G.box(2.6, 0.5, 1.0, 0.1), P.ink, { p: [0, 0.3, 0.1], parent: couch });
mk(G.box(2.6, 0.9, 0.35, 0.12), P.ink, { p: [0, 0.8, -0.32], parent: couch });
[-1, 1].forEach((k) => mk(G.box(0.95, 0.75, 0.22, 0.1), P.cream, { p: [k * 0.55, 0.88, -0.12], r: [-0.12, 0, 0], parent: couch }));
[-1, 1].forEach((k) => mk(G.box(0.3, 0.7, 1.0, 0.1), P.ink, { p: [k * 1.25, 0.45, 0.1], parent: couch }));

/* ---------------- the cast ---------------- */
const nar = person({ skin: P.skinN, top: P.accent, hipY: 0.55, armA: 0.34, armB: 0.32, hair: hairNarrator, lips: "#B5524A" });
nar.root.position.set(NX, 0, 0);
[-1, 1].forEach((k) => mk(G.cap(0.12, 0.34), P.ink, { p: [k * 0.14, 0.3, 0], parent: nar.root }));
const ken = person({ skin: P.skinK, top: P.cream, apron: P.ink, sleeve: P.cream, hipY: 0.62, armA: 0.4, armB: 0.4, hair: hairKenan, scale: 1.06 });
ken.root.position.set(0.6, 0, -0.12);
const cli = person({ skin: P.skinC, top: P.accent, hipY: 0.3, armA: 0.3, armB: 0.3, hair: hairClient });
cli.root.position.set(-0.35, 0, 0.42);
// the cape over the client (hides the arms: crossed underneath)
mk(G.lathe([[0.001, 1.02], [0.16, 1.0], [0.36, 0.86], [0.6, 0.45], [0.7, 0.12], [0.62, 0.04], [0.001, 0.04]]), "#6A6A6A", { parent: cli.root });
Object.values(cli.arms).forEach((A) => { A.up.visible = A.fore.visible = A.hand.visible = false; });
const mir = person({ skin: P.skinM, top: P.accent, sleeve: P.accent, collar: "#3E3E3E", hipY: 0.5, armA: 0.32, armB: 0.3, hair: hairMirza });
mir.root.position.set(HX, 0, -0.05);
// Mirza's legs (seated: thighs forward, shins down)
[-1, 1].forEach((k) => { mk(G.cap(0.12, 0.38), "#2E2E2E", { p: [k * 0.16, 0.56, 0.3], r: [Math.PI / 2, 0, 0], parent: mir.root }); mk(G.cap(0.11, 0.36), "#2E2E2E", { p: [k * 0.16, 0.3, 0.58], parent: mir.root }); });
// Kenan's legs (behind the counter, mostly hidden)
[-1, 1].forEach((k) => mk(G.cap(0.12, 0.45), P.accent, { p: [k * 0.15, 0.36, 0], parent: ken.root }));

/* ---------------- speech → mouth (from the per-letter times in timing.js) ---------------- */
const VIS = (ch) => { ch = (ch || " ").toLowerCase(); if ("aá".includes(ch)) return 1; if ("eo".includes(ch)) return 0.78; if ("iu".includes(ch)) return 0.45; if ("mbp".includes(ch)) return 0.02; if (/[a-zčćšžđ]/.test(ch)) return 0.3; return 0.05; };
function speech(t) {
  for (const id of Object.keys(T.lines)) {
    const L = T.lines[id]; if (t < L.start || t > L.end) continue;
    const tm = L.times, tx = L.text; let i = 0;
    while (i + 1 < tm.length && tm[i + 1] <= t) i++;
    if (t < tm[0]) return 0;
    const f = tm[i + 1] > tm[i] ? clamp((t - tm[i]) / (tm[i + 1] - tm[i])) : 0;
    const v = lerp(VIS(tx[i]), VIS(tx[i + 1]), sm(f));
    return v * Math.min(1, (L.end - t) / 0.12);
  }
  return 0;
}
const blinkAt = (t, list) => list.reduce((m, b) => Math.max(m, bump(t, b, 0.05, 0.02, 0.07)), 0);

/* ---------------- poses ---------------- */
function poseNarrator(t) {
  const sp = speech(t), pt = eo(seg(t, C.point, C.point + 0.5));
  nar.body.rotation.y = 0.18 * pt;
  nar.head.rotation.set(-0.04 + 0.05 * Math.sin(t * 3.1) + 0.04 * sp, 0.06 * Math.sin(t * 1.7) + 0.5 * pt, 0.07 - 0.04 * Math.sin(t * 2.3) - 0.06 * pt);
  const br = bump(t, C.brows, 0.12, 0.45, 0.3);
  face(nar, { open: t < 0.18 ? 0.42 : sp, smile: 0.9, blink: blinkAt(t, [0.95, 2.45]), brow: 0.25 + 0.75 * br, lx: 0.6 * pt, ly: 0, wide: 1.1 });
  // right arm (screen-left) relaxed at her side; left arm (screen-right) points at the shop
  setArm(nar, "R", V(-0.42, 0.75 + 0.02 * Math.sin(t * 2), 0.2), V(-1, 0, -0.3), V(0, 0, 1));
  const rest = V(0.42, 0.75, 0.2), aim = V(1.15, 1.32, 0.35);
  const tg = rest.clone().lerp(aim, pt);
  setArm(nar, "L", tg, V(0.3, -1, -0.4), V(0, 1, 0.2), { point: pt > 0.4 });
}
function setPhone(ph, pos, rot, tex, buzzT) {
  ph.g.position.copy(pos); ph.g.rotation.set(...rot);
  if (buzzT != null) { const bz = bump(buzzT, 0, 0.03, 0.4, 0.05); ph.g.rotation.z += 0.06 * bz * Math.sin(buzzT * 95); ph.g.position.x += 0.008 * bz * Math.sin(buzzT * 120); }
  if (tex && ph.scr.material.map !== tex) { ph.scr.material.map = tex; ph.scr.material.needsUpdate = true; }
}
const toWorld = (p, local) => p.root.localToWorld(local.clone());
function poseShop(t, after) {
  if (!after) {
    // BEFORE: Kenan stopped mid-cut, head down, both thumbs on the phone; the client fumes
    ken.body.rotation.set(0.06, 0, 0);
    ken.head.rotation.set(0.42, -0.05, 0.04 * Math.sin(t * 2));
    face(ken, { open: 0, frown: 0.8, angry: 0.5, brow: -0.2, ly: -0.8, lx: 0, blink: blinkAt(t, [3.0]) });
    const tap = Math.sin(t * 17), tapL = Math.sin(t * 17 + Math.PI);
    const ph = V(0, 1.16, 0.45);
    setArm(ken, "R", ph.clone().add(V(-0.12, -0.1 + 0.012 * tap, 0.07)), V(-1, -0.5, -0.4), V(0.3, 0.8, 0.3));
    setArm(ken, "L", ph.clone().add(V(0.12, -0.1 + 0.012 * tapL, 0.07)), V(1, -0.5, -0.4), V(-0.3, 0.8, 0.3));
    setPhone(handPhone, toWorld(ken, ph), [-2.45, 0, Math.PI], TX.lock, t - C.buzz);
    handPhone.g.visible = true; sc.g.visible = false; comb.visible = false;
    setPhone(dockPhone, DOCK.pos, DOCK.rot, TX.off);
    // client: arms crossed under the cape, glares at Kenan, then at us
    const look = sm(seg(t, C.toShop + 0.7, C.toShop + 1.0));
    cli.head.rotation.set(-0.05, lerp(0.45, 0.05, look), lerp(0.1, -0.05, look) + 0.02 * Math.sin(t * 9));
    face(cli, { open: 0, frown: 1, angry: 1, brow: -0.25, lid: 0.62, lx: lerp(1, 0, look), ly: lerp(0.3, 0, look) });
  } else {
    // AFTER: same framing; Kenan keeps cutting, smiling; the phone on the station lights up by itself
    const sway = Math.sin(t * 3.4);
    ken.body.rotation.set(0.05, -0.48, 0.03 * sway);
    ken.head.rotation.set(0.25, -0.2 + 0.04 * sway, 0.08);
    face(ken, { open: 0, smile: 1, brow: 0.3, lx: -0.7, ly: -0.5, blink: blinkAt(t, [5.0]) });
    const snip = Math.abs(Math.sin(t * 13));
    const sT = V(-0.5, 1.3 + 0.015 * sway, 0.68);
    const hR = setArm(ken, "R", sT, V(-0.2, -1, -0.5), V(0, 1, 0.3));
    sc.g.visible = true; sc.g.position.copy(hR.hand.getWorldPosition(V(0, 0, 0)));
    sc.g.quaternion.copy(ken.root.quaternion).multiply(hR.hand.quaternion); sc.g.rotateZ(0.9); sc.g.rotateX(-0.2);
    sc.blades.forEach((b, i) => (b.rotation.z = (i ? 1 : -1) * (0.06 + 0.22 * snip)));
    const cT = V(-0.4, 0.95 + 0.01 * Math.sin(t * 3.4 + 1), 0.54);
    setArm(ken, "L", cT, V(0.8, -1, -0.3), V(-0.6, 0.2, 0.6));
    comb.visible = false;
    handPhone.g.visible = false;
    const lit = t >= C.push1;
    setPhone(dockPhone, DOCK.pos, DOCK.rot, lit ? TX.push1 : TX.off, t - C.push1);
    dockPhone.scr.material.color.setScalar(lit ? lerp(0.5, 1, eo(seg(t, C.push1, C.push1 + 0.15))) : 1);
    cli.head.rotation.set(0.02, 0.06, -0.06 + 0.02 * Math.sin(t * 2.2));
    face(cli, { open: 0, smile: 0.7, brow: 0.1, lid: 0.55 + 0.45 * blinkAt(t, [4.2]) * 0, blink: blinkAt(t, [4.25]) });
  }
}
function poseHome(t) {
  const buzzT = t - C.push2, react = sm(seg(t, C.ohRight, C.ohRight + 0.2)), th = eo(seg(t, C.thumb, C.thumb + 0.35));
  const O = bump(t, C.ohRight, 0.12, 0.25, 0.15) * (1 - th);
  mir.body.rotation.set(0.04 - 0.04 * react, 0, 0);
  mir.head.rotation.set(lerp(0.35, -0.02, react) + 0.02 * Math.sin(t * 2.6), lerp(-0.1, 0.0, react), lerp(0.05, 0.1, th));
  face(mir, { open: O * 0.75, wide: 0.6, smile: lerp(0.3, 1, th), brow: lerp(0, 0.8, react) - 0.3 * th, lx: 0, ly: lerp(-0.8, 0, react), blink: blinkAt(t, [6.1]) });
  // right hand (screen-left) holds the phone at his chest, screen toward him; left hand rests, then thumbs up
  const phL = V(-0.08, 1.02, 0.42);
  setArm(mir, "R", phL.clone().add(V(-0.12, -0.17, 0.09)), V(-1, -0.6, -0.2), V(0.4, 0.7, 0.4));
  setPhone(homePhone, toWorld(mir, phL), [-0.55, 0.15, 0.08], t >= C.push2 ? TX.push2 : TX.lock, buzzT);
  const rest = V(0.34, 0.62, 0.45), up = V(0.52, 1.2, 0.5);
  setArm(mir, "L", rest.clone().lerp(up, th), V(1, -0.6, -0.4), V(0, lerp(0.2, 1, th), lerp(0.9, 0.2, th)), { thumbsUp: th > 0.5 });
}

/* ---------------- cameras ---------------- */
const SHOTS = {
  hook: { pos: V(NX, 1.42, 4.25), look: V(NX, 1.2, 0), fov: 30 },
  shop: { pos: V(0.16, 1.85, 6.5), look: V(0.16, 0.95, 0), fov: 35 },
  home: { pos: V(HX + 0.08, 1.25, 4.7), look: V(HX + 0.08, 1.0, 0), fov: 31 },
};
function cam(name, t) {
  let pos, look, fov;
  if (name === "shop" && t < C.shopIn) {
    const p = sm(seg(t, C.toShop, C.shopIn)), A = SHOTS.hook, B = SHOTS.shop; // smoothstep: half the peak speed of a cubic, calm
    pos = A.pos.clone().lerp(B.pos, p); look = A.look.clone().lerp(B.look, p); fov = lerp(A.fov, B.fov, p);
    pos.z += 0.9 * Math.sin(Math.PI * p); // a slight pull back mid-move (keeps both in view, calm)
  } else {
    const S = SHOTS[name]; pos = S.pos.clone(); look = S.look.clone(); fov = S.fov;
    if (name === "hook") pos.z -= 0.12 * sm(seg(t, 0, C.toShop));                 // a slow push on her
    if (name === "shop") pos.z -= 0.25 * sm(seg(t, C.shopIn, C.push1));            // gentle push, holds while the card is read
    if (name === "home") pos.z -= 0.22 * sm(seg(t, C.wipe2, C.push2));
  }
  camera.position.copy(pos); camera.fov = fov; camera.lookAt(look); camera.updateProjectionMatrix();
}

/* ---------------- states + the panel wipe ---------------- */
function state(name, t) {
  if (name === "hook") { poseNarrator(t); poseShop(t, false); cam("hook", t); }
  else if (name === "before") { poseNarrator(t); poseShop(t, false); cam("shop", t); }
  else if (name === "after") { poseShop(t, true); cam("shop", t); }
  else { poseHome(t); cam("home", t); }
  scene.updateMatrixWorld(true);
}
const WD = C.wipeD;
const wipeX = (t, a) => Math.round(W * eio(seg(t, a, a + WD)));
const ui = { before: document.getElementById("ui-before"), after: document.getElementById("ui-after"), home: document.getElementById("ui-home") };
const bar = document.getElementById("wipebar");
const anchors = { dm: document.getElementById("a-dm"), push1: document.getElementById("a-push1"), push2: document.getElementById("a-push2") };
function clipUI(el, l, r) { el.style.clipPath = r <= l ? "inset(0 100% 0 0)" : `inset(-40px ${W - r}px -40px ${l}px)`; }
function anchor(el, world, centre) {
  const p = world.clone().project(camera), x = (p.x + 1) / 2 * W, y = (1 - p.y) / 2 * H;
  el.style.left = `${(centre ? W / 2 : x).toFixed(1)}px`; el.style.top = `${y.toFixed(1)}px`;
  if (centre) el.style.setProperty("--tx", `${Math.max(-330, Math.min(330, x - W / 2)).toFixed(1)}px`);
}

function renderAt(t) {
  const w1 = wipeX(t, C.wipe1), w2 = wipeX(t, C.wipe2);
  const first = t < C.toShop ? "hook" : "before";
  // which states share the frame (old on the right of the wipe, new from the left)
  let A, B = null, x = 0;
  if (t < C.wipe1) A = first;
  else if (t < C.wipe1 + WD) { A = "before"; B = "after"; x = w1; }
  else if (t < C.wipe2) A = "after";
  else if (t < C.wipe2 + WD) { A = "after"; B = "home"; x = w2; }
  else A = "home";
  renderer.setScissorTest(false);
  state(A, t); renderer.render(scene, camera);
  // anchors (static scene points, so the cards never move while they are read)
  if (A === "before" || A === "hook") anchor(anchors.dm, toWorld(ken, V(0, 1.62, 0.42)));
  if (A === "after") anchor(anchors.push1, DOCK.pos.clone().add(V(0, -0.2, 0.05)), true);
  if (B) {
    renderer.setScissorTest(true); renderer.setScissor(0, 0, x, H);
    state(B, t); renderer.render(scene, camera); renderer.setScissorTest(false);
    if (B === "after") anchor(anchors.push1, DOCK.pos.clone().add(V(0, -0.2, 0.05)), true);
    if (B === "home") anchor(anchors.push2, toWorld(mir, V(-0.08, 0.86, 0.45)), true);
  }
  if (A === "home") anchor(anchors.push2, toWorld(mir, V(-0.08, 0.86, 0.45)), true);
  // UI layers follow their state's side of the wipe
  const inW1 = t >= C.wipe1 && t < C.wipe1 + WD, inW2 = t >= C.wipe2 && t < C.wipe2 + WD;
  clipUI(ui.before, t < C.wipe1 ? 0 : inW1 ? w1 : W, W);
  clipUI(ui.after, 0, t < C.wipe1 ? 0 : inW1 ? w1 : t < C.wipe2 ? W : inW2 ? W : 0);
  if (inW2) clipUI(ui.after, w2, W);
  clipUI(ui.home, 0, t < C.wipe2 ? 0 : inW2 ? w2 : W);
  bar.style.visibility = B ? "visible" : "hidden";
  bar.style.left = `${x}px`;
}

/* ---------------- boot ---------------- */
renderer.compile(scene, camera);
renderAt(window.__hfThreeTime || 0);
resolveReady();
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__toonRender = renderAt;
