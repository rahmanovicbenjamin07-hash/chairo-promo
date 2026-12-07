/* directions/shared/kit.js — stills kit for out-partying directions. Pieces copied verbatim from ovako-zaradjujes-b/lib/world.js
   (renderer + post pass, helpers, the person rig + IK, the rounded iPhone, the capsule hand parts, the phone-to-face hand of Mirza
   generalised as makeFaceHold). Sets are built per direction. */
import * as THREE from "three";
const W = 1080, H = 1920, FPS = 30;
/* ---------------- helpers ---------------- */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, p) => a + (b - a) * p;
const sm = (p) => { p = clamp(p); return p * p * (3 - 2 * p); };
const eio = (p) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2; };
const eo = (p) => 1 - (1 - clamp(p)) ** 3;
const pulse = (t, a, b, fi, fo) => Math.min(seg(t, a, a + fi), 1 - seg(t, b - fo, b));
const spring = (x, k = 9, w = 17) => (x <= 0 ? 0 : 1 - Math.exp(-k * x) * Math.cos(w * x));
function rng(seed) { return () => { seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const lerp3 = (a, b, p) => a.map((v, i) => lerp(v, b[i], p));

/* ---------------- renderer + post ---------------- */
const canvas = document.getElementById("gl");   // out-partying: copied from directions/shared/kit.js (the ovako-zaradjujes-b world.js pieces)
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: "high-performance" });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.autoClear = false;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(36, W / H, 0.05, 60);
const NEAR = 0.05, FAR = 60;
const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
// v8: mipmaps on the scene colour, so the bloom's taps read a 8 × 8 px average (see the bloom loop)
rt.texture.generateMipmaps = true; rt.texture.minFilter = THREE.LinearMipmapLinearFilter;
rt.depthTexture = new THREE.DepthTexture(W, H);
rt.depthTexture.type = THREE.FloatType;

const post = new THREE.ShaderMaterial({
  uniforms: {
    tC: { value: rt.texture }, tD: { value: rt.depthTexture }, res: { value: new THREE.Vector2(W, H) },
    focus: { value: 3 }, ap: { value: 8 }, expo: { value: 1 }, alpha: { value: 1 },
    gradeA: { value: new THREE.Vector3(1, 1, 1) }, gradeB: { value: new THREE.Vector3(1, 1, 1) },
    flood: { value: 0 }, floodC: { value: new THREE.Vector2(0.5, 0.5) }, bloom: { value: 0.5 }, frame: { value: 0 },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
  fragmentShader: `
    uniform sampler2D tC, tD; uniform vec2 res, floodC;
    uniform float focus, ap, expo, alpha, bloom, frame, flood; uniform vec3 gradeA, gradeB;
    varying vec2 vUv;
    const float NEAR = ${NEAR.toFixed(3)}, FAR = ${FAR.toFixed(1)}, MAXR = 26.;
    float lin(vec2 uv){ float d = texture2D(tD, uv).x; float z = d * 2. - 1.; return 2. * NEAR * FAR / (FAR + NEAR - z * (FAR - NEAR)); }
    float coc(float z){ return min(MAXR, ap * abs(z - focus) / max(z, .001)); }
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 uv0 = vUv;
      float zc = lin(uv0), cc = coc(zc);
      vec3 acc = texture2D(tC, uv0).rgb; float ws = 1.;
      if (cc > .35) {
        for (int i = 0; i < 80; i++) {
          float fi = float(i);
          float r = sqrt((fi + .5) / 80.) * MAXR;
          float a = fi * 2.39996323;
          vec2 uv = uv0 + vec2(cos(a), sin(a)) * r / res;
          float zs = lin(uv); float sc = coc(zs);
          if (zs > zc) sc = min(sc, cc);
          float w = smoothstep(r - 1.5, r + .5, sc);
          acc += texture2D(tC, uv).rgb * w; ws += w;
        }
      }
      vec3 c = acc / ws;
      vec3 b = vec3(0.);
      for (int i = 0; i < 24; i++) {
        float fi = float(i); float a = fi * 2.39996323; float r = 10. + 50. * sqrt((fi + .5) / 24.);
        // v8: each tap reads mip level 3 (an 8 × 8 px average): a thin hot highlight (a phone rim, a lit fingertip) no longer turns
        // into 24 sharp ghost copies of itself (the v7 "weird lines" by her phone); a broad bright area still blooms
        vec3 s = texture2D(tC, uv0 + vec2(cos(a), sin(a)) * r / res, 3.).rgb;
        b += max(s - vec3(1.8), vec3(0.));   // v4: threshold 1.8 (was .85): lamps, screens and faces never bloom
      }
      c += b / 24. * bloom;
      c *= expo;
      // the gold flood: the warm grade spreads out from the phone in a soft ring
      vec2 q = (uv0 - floodC) * vec2(res.x / res.y, 1.);
      float fw = 1. - smoothstep(flood * 1.9 - .35, flood * 1.9, length(q));
      fw = clamp(fw * step(.001, flood), 0., 1.);
      c *= mix(gradeA, gradeB, fw);
      // out-partying v2: no gold ring at the flood front (it read as a 2-frame glow halo round the phone at 4.20 / 6.20 / 8.0)
      c = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14);
      vec2 vq = (vUv - .5) * vec2(1.05, 1.);
      c *= 1. - .30 * smoothstep(.35, .95, length(vq) * 1.25);
      c = pow(clamp(c, 0., 1.), vec3(1. / 2.2));
      c += (hash(gl_FragCoord.xy + frame * 7.13) - .5) * .035;
      gl_FragColor = vec4(c, alpha);
    }`,
  depthTest: false, depthWrite: false, transparent: true,
});
const postScene = new THREE.Scene();
postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post));
const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

/* ---------------- materials + mesh helpers ---------------- */
const matCache = new Map();
function M(color, o = {}) {
  const key = color + JSON.stringify(o);
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.85, metalness: 0, ...o }));
  return matCache.get(key);
}
function mesh(geo, mat, parent, x = 0, y = 0, z = 0, shadow = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = shadow; m.receiveShadow = true;
  (parent || scene).add(m);
  return m;
}
function boxMM(x0, y0, z0, x1, y1, z1, mat, parent, shadow = true) {
  return mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat, parent, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, shadow);
}
function canvasTex(w, h, draw) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const g = cv.getContext("2d"); draw(g, w, h);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  tx.userData = { cv, g };
  return tx;
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

/* ---------------- lights ---------------- */
const hemi = new THREE.HemisphereLight(0x2a3a66, 0x140e0c, 0.6); scene.add(hemi);
const key = new THREE.DirectionalLight(0x7f9cff, 0.6);
key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.5, far: 20 });
key.shadow.bias = -0.0012; key.shadow.normalBias = 0.045; key.shadow.radius = 4;
scene.add(key, key.target);
const pl = (c_, d = 6) => { const l = new THREE.PointLight(c_, 0, d, 1.6); scene.add(l); return l; };
const sconceL = pl(0xffb066), sconceR = pl(0xffb066), faceLight = pl(0xffcf9c, 4), phoneLight = pl(0xa8ccff, 2.5), goldFill = pl(0xffc070, 8), winLight = pl(0x6f8cff, 6);
const homeLamp = pl(0xffa860, 5), homePhone = pl(0xa8ccff, 2.2), homeWin = pl(0x6f8cff, 6);
/* ================= people ================= */
/* One rig for every character. Local space faces +z; their RIGHT side is local −x.
   Face parts (eyes, pupils, brows, mouth, nose, hair) are children of the head group: they move as one with the head. */
function person(o) {
  // v6 (owner: "her hair is transparent at the top"): the hair caps are open sphere slices; single-sided, their inside was culled
  // (from below/the side you looked through the rim), and the bob's lit top took the wall's tone. Hair is double-sided now.
  const SK = M(o.skin), HAIR = M(o.hairC, { side: THREE.DoubleSide }), SHIRT = M(o.shirt), PANTS = M(o.pants), DARK = M(0x141012);
  const P = { o };
  P.root = new THREE.Group(); scene.add(P.root);
  P.pelvis = new THREE.Group(); P.root.add(P.pelvis);
  mesh(new THREE.CapsuleGeometry(0.12, 0.12, 4, 10), PANTS, P.pelvis).rotation.z = Math.PI / 2;
  P.torso = new THREE.Group(); P.pelvis.add(P.torso);
  P.chest = mesh(new THREE.CapsuleGeometry(0.15, 0.24, 4, 12), SHIRT, P.torso, 0, 0.27, 0); P.chest.scale.set(1.2, 1, 0.72);
  if (o.jacket) { // open blazer: the shirt shows in front. v4: parented to the chest (same breathing scale), set back from the shirt by a
    // fixed margin, so the grey never pokes through the dark top (the v3 0:10 bug: the breathing chest dipped behind the static blazer)
    const j = mesh(new THREE.CapsuleGeometry(0.155, 0.22, 4, 12), M(o.jacket), P.chest, 0, 0.01, -0.035); j.scale.set(1.25 / 1.2, 1, 0.66 / 0.72);
    mesh(new THREE.BoxGeometry(0.1 / 1.2, 0.3, 0.02 / 0.72), SHIRT, P.chest, 0, 0.03, 0.1 / 0.72); }
  // v6 (owner: "a weird rectangular plate in front of his body"): the apron was a flat box standing off the chest; it is now a
  // curved bib that hugs the chest (an open cylinder slice on the chest's own scale, a hair outside its surface)
  if (o.apron) { const a = mesh(new THREE.CylinderGeometry(0.153, 0.156, 0.34, 16, 1, true, -Math.PI * 0.4, Math.PI * 0.8), M(o.apron, { side: THREE.DoubleSide }), P.chest, 0, -0.02, 0); a.scale.set(1, 1, 1.02); }
  mesh(new THREE.CylinderGeometry(0.048, 0.055, 0.1, 8), SK, P.torso, 0, 0.53, 0);
  P.sh = [V(-0.19, 0.44, 0), V(0.19, 0.44, 0)].map((p) => { const ob = new THREE.Object3D(); ob.position.copy(p); P.torso.add(ob); return ob; }); // [right, left]
  P.hip = [V(-0.1, 0, 0.02), V(0.1, 0, 0.02)].map((p) => { const ob = new THREE.Object3D(); ob.position.copy(p); P.pelvis.add(ob); return ob; });
  // head
  const head = new THREE.Group(); head.position.set(0, 0.57, 0); head.rotation.order = "YXZ"; P.torso.add(head); P.head = head;
  const HC = 0.12; // head centre above the neck pivot
  const sk = mesh(new THREE.IcosahedronGeometry(0.115, 1), SK, head, 0, HC, 0); sk.scale.set(0.9, 1.08, 0.98);
  const jaw = mesh(new THREE.IcosahedronGeometry(0.085, 1), SK, head, 0, HC - 0.055, 0.025); jaw.scale.set(0.95, 0.8, 0.95);
  [-1, 1].forEach((s) => mesh(new THREE.SphereGeometry(0.026, 6, 5), SK, head, s * 0.103, HC, -0.005).scale.set(0.5, 1, 0.8));
  mesh(new THREE.ConeGeometry(0.017, 0.04, 4), M(o.nose ?? o.skin, { emissive: o.skin, emissiveIntensity: 0.12 }), head, 0, HC - 0.012, 0.116, false).rotation.x = Math.PI / 2 - 0.15;
  // eyes: white + iris, blink = squash the eye group; the lid (skin) closes over it
  P.eyes = [-1, 1].map((s) => {
    const g = new THREE.Group(); g.position.set(s * 0.04, HC + 0.02, 0.091); head.add(g); // v2: inset (were proud of the silhouette in 3/4)
    const w = mesh(new THREE.SphereGeometry(0.019, 10, 8), M(0xf4f1ea, { roughness: 0.4 }), g, 0, 0, 0, false); w.scale.set(1.12, 1, 0.42);
    const pu = mesh(new THREE.SphereGeometry(0.0115, 8, 6), M(o.iris ?? 0x2a1a10, { roughness: 0.3 }), g, 0, 0, 0.007, false); pu.scale.z = 0.5;
    const hl = mesh(new THREE.SphereGeometry(0.0035, 5, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }), pu, 0.004, 0.004, 0.006, false);
    const lid = mesh(new THREE.SphereGeometry(0.021, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), SK, g, 0, 0, 0, false); lid.scale.set(1.12, 1, 0.52);
    if (o.lashes) { const l = mesh(new THREE.BoxGeometry(0.036, 0.004, 0.006), DARK, g, 0, 0.012, 0.006, false); l.userData.base = 0.012; g.userData.lash = l; }
    return { g, pu, lid, w };
  });
  P.brows = [-1, 1].map((s) => mesh(new THREE.BoxGeometry(o.browW ?? 0.04, o.browH ?? 0.009, 0.012), M(o.browC ?? o.hairC), head, s * 0.043, HC + 0.056, 0.097, false));
  // mouth: a dark opening (scaled by the lip sync) between two lips; corners bend for a smile / frown
  const mouth = new THREE.Group(); mouth.position.set(0, HC - 0.058, 0.103); head.add(mouth); P.mouth = mouth;
  P.mIn = mesh(new THREE.SphereGeometry(0.02, 10, 6), M(0x3a1414), mouth, 0, 0, 0, false); P.mIn.scale.set(1.1, 0.1, 0.35);
  P.teeth = mesh(new THREE.BoxGeometry(0.03, 0.006, 0.004), M(0xf4f1ea), mouth, 0, 0.004, 0.006, false);
  const lipC = M(o.lips ?? 0x8a4a3a);
  P.lipU = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(0, 0.004, 0.004); mouth.add(g); const m = mesh(new THREE.CapsuleGeometry(0.0045, 0.018, 3, 6), lipC, g, s * 0.011, 0, 0, false); m.rotation.z = Math.PI / 2; g.userData.s = s; return g; });
  P.lipD = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(0, -0.004, 0.004); mouth.add(g); const m = mesh(new THREE.CapsuleGeometry(0.005, 0.016, 3, 6), lipC, g, s * 0.01, 0, 0, false); m.rotation.z = Math.PI / 2; g.userData.s = s; return g; });
  // hair
  if (o.hair === "bob") {
    const cap = mesh(new THREE.SphereGeometry(0.128, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.42), HAIR, head, 0, HC + 0.012, -0.012); cap.scale.set(0.98, 1.08, 1.04); cap.rotation.x = -0.32;
    const back = mesh(new THREE.CylinderGeometry(0.125, 0.14, 0.2, 14, 1, true, Math.PI * 0.36, Math.PI * 1.28), HAIR, head, 0, HC - 0.04, -0.012); back.material = M(o.hairC, { side: THREE.DoubleSide });
    back.scale.set(0.98, 1, 1.0);
  } else if (o.hair === "fade") {
    const sides = mesh(new THREE.SphereGeometry(0.118, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.42), M(o.fadeC ?? 0x3b2a20), head, 0, HC + 0.01, -0.012); sides.scale.set(0.93, 1.1, 1.0); sides.rotation.x = -0.25;
    const top = mesh(new THREE.SphereGeometry(0.112, 14, 6, 0, Math.PI * 2, 0, Math.PI * 0.32), HAIR, head, 0, HC + 0.028, -0.008); top.scale.set(0.95, 1.12, 1.04); // v2: a low cap (the cylinder read as a hat)
  } else if (o.hair === "curly") {
    const sides = mesh(new THREE.SphereGeometry(0.118, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.42), M(o.fadeC ?? 0x2a1d16), head, 0, HC + 0.01, -0.012); sides.scale.set(0.93, 1.1, 1.0); sides.rotation.x = -0.25;
    const R = rng(77); for (let i = 0; i < 22; i++) { const a = R() * Math.PI * 2, r = 0.03 + R() * 0.06; mesh(new THREE.IcosahedronGeometry(0.026, 0), HAIR, head, Math.cos(a) * r, HC + 0.085 + R() * 0.03 - r * 0.25, Math.sin(a) * r * 0.95 - 0.01, false); }
  } else if (o.hair === "short") {
    const cap = mesh(new THREE.SphereGeometry(0.121, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.45), HAIR, head, 0, HC + 0.01, -0.012); cap.scale.set(0.95, 1.1, 1.02); cap.rotation.x = -0.28;
  }
  if (o.beard) {
    const beard = mesh(new THREE.SphereGeometry(0.104, 14, 6, 0, Math.PI, Math.PI * 0.68, Math.PI * 0.26), HAIR, head, 0, HC - 0.01, 0.0); beard.scale.set(0.95, 1.15, 1.06);
  }
  if (o.earrings) [-1, 1].forEach((s) => mesh(new THREE.SphereGeometry(0.008, 6, 4), M(0xe0b050, { metalness: 0.7, roughness: 0.3 }), head, s * 0.104, HC - 0.03, 0.0, false));
  // limbs (placed by 2-bone IK every frame, in world space)
  P.L = { ua: 0.29, fa: 0.27, th: 0.45, sh: 0.45 };
  const bone = (len, r, mat) => mesh(new THREE.CapsuleGeometry(r, len, 4, 8), mat, scene);
  const sleeve = M(o.jacket ?? o.shirt), fore = o.longSleeve ? M(o.jacket ?? o.shirt) : SK;
  P.arms = [0, 1].map(() => {
    const a = { ua: bone(P.L.ua, 0.048, sleeve), fa: bone(P.L.fa, 0.04, fore), hand: new THREE.Group() };
    scene.add(a.hand);
    a.palm = mesh(new THREE.CapsuleGeometry(0.03, 0.022, 3, 8), SK, a.hand, 0, 0.042, 0); a.palm.scale.set(1.05, 1, 0.5);   // v4: a rounded palm (was a box)
    // v2: four fingers (each a group that curls at its knuckle) + a thumb group
    a.fingers = [-0.0235, -0.008, 0.008, 0.0235].map((x, j) => { const g = new THREE.Group(); g.position.set(x, 0.074, 0); a.hand.add(g);
      const len = [0.03, 0.036, 0.038, 0.034][j]; mesh(new THREE.CapsuleGeometry(0.0082, len, 3, 6), SK, g, 0, len / 2 + 0.004, 0, false); return g; });
    a.thumb = new THREE.Group(); a.hand.add(a.thumb); mesh(new THREE.CapsuleGeometry(0.0095, 0.03, 3, 6), SK, a.thumb, 0, 0.022, 0, false);
    if (o.longSleeve) a.cuff = mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.03, 8), SK, a.hand, 0, 0.0, 0);
    return a;
  });
  P.legs = [0, 1].map(() => {
    const foot = new THREE.Group(); scene.add(foot);
    mesh(new THREE.BoxGeometry(0.09, 0.06, 0.22), M(o.shoes ?? 0x1b1b1d), foot, 0, 0.0, 0.03);
    return { th: bone(P.L.th, 0.068, PANTS), sh: bone(P.L.sh, 0.055, PANTS), foot };
  });
  return P;
}
function placeBone(m, A, B) { m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, B.clone().sub(A).normalize()); }
function ik(S, Tg, a, b, pole) {
  const d = Tg.clone().sub(S); let L = d.length(); const dir = d.normalize();
  L = clamp(L, 0.05, a + b - 0.002);
  const x = (a * a - b * b + L * L) / (2 * L), h = Math.sqrt(Math.max(0, a * a - x * x));
  const pp = pole.clone().sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
  const E = S.clone().add(dir.clone().multiplyScalar(x)).add(pp.multiplyScalar(h));
  return { E, T: S.clone().add(dir.clone().multiplyScalar(L)) };
}
function basisQ(normal, long) {
  const z = normal.clone().normalize(), x = long.clone().cross(z).normalize(), y = z.clone().cross(x);
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const DEF_FACE = { blink: 0, lx: 0, ly: 0, brow: 0, browIn: 0, open: 0, round: 0, smile: 0 };
/* pose: { pos:[x,y,z] (world, pelvis), yaw, lean, side, twist, hy, hp, hr, face:{...}, hands:[R,L] world targets,
           handRoll:[..], poles:[..], feet:[R,L] world targets, kneePole, breath } */
function apply(P, pose) {
  P.root.position.set(0, 0, 0); P.root.rotation.set(0, 0, 0);
  P.pelvis.position.set(...pose.pos); if (pose.q) P.pelvis.quaternion.copy(pose.q); else P.pelvis.rotation.set(0, pose.yaw, 0);
  P.torso.rotation.set(pose.lean || 0, pose.twist || 0, pose.side || 0, "YXZ");
  const br = pose.breath || 0; P.chest.scale.set(1.2 + 0.02 * br, 1 + 0.03 * br, 0.72 + 0.02 * br);
  P.head.rotation.set(pose.hp || 0, pose.hy || 0, pose.hr || 0);
  const f = Object.assign({}, DEF_FACE, pose.face);
  P.eyes.forEach((e) => {
    const b = clamp(f.blink);
    e.lid.rotation.x = lerp(-1.25, 0.0, b) + 0.25 * Math.max(0, -f.brow) * (1 - b);  // the lid comes down over the eye
    e.lid.visible = true;
    e.pu.position.set(clamp(f.lx, -1, 1) * 0.0065, clamp(f.ly, -1, 1) * 0.005, 0.007);
    if (e.g.userData.lash) e.g.userData.lash.position.y = lerp(0.012, -0.002, b);
  });
  P.brows.forEach((b, i) => { const s = i ? 1 : -1; b.position.y = P.head.children[0].position.y + 0.056 + 0.014 * Math.max(0, f.brow) - 0.006 * Math.max(0, -f.brow);
    b.rotation.z = s * (0.35 * Math.max(0, -f.brow) * -1 + 0.0) * -1 + s * 0.15 * f.browIn; });
  // brows: frown (brow < 0) pulls the inner ends down
  P.brows.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = s * 0.34 * Math.max(0, -f.brow) - s * 0.1 * Math.max(0, f.brow); });
  // v2: one eyebrow up (the narrator's deadpan on "Šalim se."): brow1 lifts the left brow only
  if (f.brow1) { P.brows[1].position.y += 0.022 * f.brow1; P.brows[1].rotation.z -= 0.22 * f.brow1; P.brows[0].position.y -= 0.004 * f.brow1; P.brows[0].rotation.z -= 0.12 * f.brow1; }
  const op = clamp(f.open), rd = clamp(f.round), smi = clamp(f.smile, -1, 1);
  P.mIn.scale.set(lerp(1.1, 0.7, rd) * (1 + 0.15 * smi), 0.08 + 1.05 * op, 0.35);
  P.teeth.visible = op > 0.25 && rd < 0.5; P.teeth.position.y = 0.004 + 0.012 * op;
  const wide = lerp(1, 0.72, rd) * (1 + 0.15 * Math.max(0, smi));
  P.lipU.forEach((g) => { const s = g.userData.s; g.position.y = 0.003 + 0.011 * op; g.rotation.z = s * 0.35 * smi; g.scale.x = wide; });
  P.lipD.forEach((g) => { const s = g.userData.s; g.position.y = -0.003 - 0.02 * op; g.rotation.z = -s * -0.35 * smi * 0.9; g.scale.x = wide; });
  P.root.updateMatrixWorld(true);
  // arms
  const ends = [];
  [0, 1].forEach((i) => {
    const S = P.sh[i].getWorldPosition(V(0, 0, 0)), Tg = pose.hands[i], A = P.arms[i];
    const r = ik(S, Tg, P.L.ua, P.L.fa, pose.poles ? pose.poles[i] : V(i ? 0.6 : -0.6, -1, -0.5));
    placeBone(A.ua, S, r.E); placeBone(A.fa, r.E, r.T);
    const dir = r.T.clone().sub(r.E).normalize();
    A.hand.position.copy(r.T);
    // the hand continues the forearm; palmN = which way the palm faces (world), default: inward + down
    const pn = (pose.palm && pose.palm[i]) || V(i ? -1 : 1, 0, 0).applyAxisAngle(UP, pose.yaw || 0);
    const n2 = pn.clone().sub(dir.clone().multiplyScalar(pn.dot(dir))).normalize();
    A.hand.quaternion.copy(basisQ(n2, dir)).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)));
    // after this: hand local +y = along the forearm, local +z = palm normal
    A.hand.quaternion.copy(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(dir.clone().cross(n2).normalize(), dir, n2)));
    const mode = (pose.handMode && pose.handMode[i]) || "open";
    A.thumb.visible = true;
    const side = i ? -1 : 1; // thumb on the inner side of the hand
    const curl = mode === "fist" || mode === "grip" || mode === "thumb" ? [1.55, 1.6, 1.6, 1.5] : mode === "point" ? [1.5, 1.5, 1.55, 0.08] : mode === "flat" ? [0.2, 0.22, 0.25, 0.3] : [0.35, 0.3, 0.32, 0.45];
    A.fingers.forEach((g, j) => { g.rotation.set(curl[side > 0 ? j : 3 - j], 0, 0); });   // curl[3] = the index finger (thumb side)
    if (mode === "thumb") A.thumb.visible = false;
    else if (mode === "fist" || mode === "grip" || mode === "point") { A.thumb.position.set(side * 0.028, 0.045, 0.02); A.thumb.rotation.set(1.0, 0, side * 0.35); }
    else { A.thumb.position.set(side * 0.034, 0.03, 0.012); A.thumb.rotation.set(0.2, 0, side * 0.75); }
    A.end = r.T; A.dir = dir; A.n = n2;
    ends.push(r.T);
  });
  // legs
  [0, 1].forEach((i) => {
    const Lg = P.legs[i], hip = P.hip[i].getWorldPosition(V(0, 0, 0)), F = pose.feet[i];
    const r = ik(hip, F, P.L.th, P.L.sh, (pose.kneePoles && pose.kneePoles[i]) || pose.kneePole || V(0, 0.3, 1).applyAxisAngle(UP, pose.yaw || 0));
    placeBone(Lg.th, hip, r.E); placeBone(Lg.sh, r.E, r.T);
    Lg.foot.position.copy(r.T).add(V(0, -0.02, 0)); Lg.foot.position.y = Math.max(0.03, Lg.foot.position.y);
    if (pose.footQ) Lg.foot.quaternion.copy(pose.footQ[i]); else Lg.foot.rotation.set(0, pose.footYaw ?? pose.yaw, 0);
  });
  return ends;
}
/* v4: ONE rounded iPhone 16 Pro body for every phone (owner: never a sharp-cornered block), in the lib/iphone.js proportions
   (412 × 866 pt body, r 66; bezel 404 × 858, r 62; screen 390 × 844, r 55; 1 pt = 0.1738 mm): a titanium rounded slab with
   a soft bevel, black glass, and the screen = the REAL app screen (lib/phones.js, captured to frames by tools/capture-screens.mjs),
   so the same object is seen from the wide shot to the close-up. Local: x = width, y = towards the top, z = out of the screen. */
const PT = 0.0716 / 412, PH_D = 0.0083, PH_W = 390 * PT, PH_H = 844 * PT;
function rrShape(w, h, r) {
  const s_ = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s_.moveTo(x + r, y); s_.lineTo(x + w - r, y); s_.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s_.lineTo(x + w, y + h - r); s_.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s_.lineTo(x + r, y + h); s_.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s_.lineTo(x, y + r); s_.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s_;
}
function flatRR(w, h, r) {   // a rounded rectangle with 0..1 UVs over its box
  const g = new THREE.ShapeGeometry(rrShape(w, h, r), 14), pa = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < pa.count; i++) uv.setXY(i, (pa.getX(i) + w / 2) / w, (pa.getY(i) + h / 2) / h);
  return g;
}
const BEV = 0.0009;
const phoneBodyGeo = (() => { const g = new THREE.ExtrudeGeometry(rrShape(412 * PT - 2 * BEV, 866 * PT - 2 * BEV, 66 * PT - BEV), { depth: PH_D - 2 * BEV, bevelEnabled: true, bevelThickness: BEV, bevelSize: BEV, bevelSegments: 3, curveSegments: 14 });
  g.translate(0, 0, -(PH_D - 2 * BEV) / 2); g.computeVertexNormals(); return g; })();
const phoneTiM = new THREE.MeshStandardMaterial({ color: 0x77777c, metalness: 0.75, roughness: 0.32 });
const phoneBackM = new THREE.MeshStandardMaterial({ color: 0x3a3a3e, metalness: 0.2, roughness: 0.55 });
const phoneGlassM = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.18, metalness: 0.1 });
const bezelGeo = flatRR(404 * PT, 858 * PT, 62 * PT), screenGeo = flatRR(PH_W, PH_H, 55 * PT);
// v8 (owner: "weird lines at the phone's top-right corner, a rounded thing with lines above it"): in the phone close-up the polished
// rim's specular glint went far past the bloom threshold (1.8), and the bloom's 24 sparse taps (10–60 px) copied that thin bright
// curve 24 times around the corner: a fan of thin ghost arcs over her hair/neck. Her phone's rim is satin now (no glint over the
// threshold: one clean rounded edge); Kenan's and Mirza's phones keep the v7 material.
const phoneTiSatinM = new THREE.MeshStandardMaterial({ color: 0x77777c, metalness: 0.75, roughness: 0.55 });
function makePhone(tiM = phoneTiM) {
  const g = new THREE.Group(); scene.add(g);
  const body = new THREE.Mesh(phoneBodyGeo, [phoneBackM, tiM]); body.castShadow = true; body.receiveShadow = true; g.add(body);
  const bz = new THREE.Mesh(bezelGeo, phoneGlassM); bz.position.z = PH_D / 2 + 0.00006; g.add(bz);
  const tex = new THREE.Texture(); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const sm_ = new THREE.MeshBasicMaterial({ color: 0xffffff, map: tex });
  const scr = new THREE.Mesh(screenGeo, sm_); scr.position.z = PH_D / 2 + 0.00012; g.add(scr);
  return { g, sm: sm_, tex, cur: null };
}
/* v4: low-poly hand parts built from capsules (a bone between two points) */
function capsule(parent, mat, A, B, r) {
  const d = B.clone().sub(A), L = Math.max(0.001, d.length() - 2 * r * 0.6);
  const m = mesh(new THREE.CapsuleGeometry(r, L, 3, 7), mat, parent, 0, 0, 0, false);
  m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); return m;
}
const NSK = M(0xc98f6c), NNAIL = M(0xe2b39a);
const SXG = -1;   // the mirror of v4's left-hand grip (Senad's): a right hand
const GRIP_WRIST = V(SXG * -0.016, -0.083, -0.024);
// v6: the same right-hand grip is built on Mirza's phone too (v5: his rig fist sat on the phone and clipped through it)
function makeGrip(phone, NSK, NNAIL) {
  const gripN = new THREE.Group(); phone.g.add(gripN);
  const X = (x) => SXG * x, hw = 412 * PT / 2, zb = -PH_D / 2, v = (x, y, z) => V(X(x), y, z);
  // v8 (owner: "the hand holding the phone has a rectangular block for a palm"): the palm was a 5.6 × 7.4 × 2.2 cm box; it is a
  // rounded palm now (a flattened capsule, like the rig hands' palms: the same build as every other hand in the film) with a soft
  // heel, lying on the phone's back; the fingers, thumb and wrist are unchanged
  const palm = mesh(new THREE.CapsuleGeometry(0.026, 0.026, 4, 10), NSK, gripN, X(-0.01), -0.038, zb - 0.011, false); palm.scale.set(1.05, 1, 0.38); palm.rotation.z = SXG * 0.12;
  mesh(new THREE.SphereGeometry(0.019, 8, 6), NSK, gripN, X(-0.018), -0.066, zb - 0.012, false).scale.set(1.1, 0.8, 0.55);   // the heel of the hand
  capsule(gripN, NSK, v(-0.03, -0.08, zb - 0.01), v(-hw - 0.004, -0.06, zb + 0.001), 0.013);              // the heel of the thumb (thenar)
  capsule(gripN, NSK, v(-hw - 0.004, -0.06, zb + 0.001), v(-hw - 0.002, -0.045, PH_D / 2 + 0.003), 0.0095);  // the thumb, round the edge
  capsule(gripN, NSK, v(-hw - 0.002, -0.045, PH_D / 2 + 0.003), v(-hw + 0.006, -0.032, PH_D / 2 + 0.004), 0.0088); // its tip, over the frame
  const tn = mesh(new THREE.BoxGeometry(0.008, 0.009, 0.002), NNAIL, gripN, X(-hw + 0.005), -0.034, PH_D / 2 + 0.0085, false); tn.rotation.z = SXG * -0.55;
  // four fingers run along the back and curl over the other edge: the tips sit over the frame
  [[-0.058, 0.9], [-0.038, 1], [-0.018, 1], [0.002, 0.92]].forEach(([y, k]) => {
    const x0 = -0.008, xe = hw + 0.004;
    capsule(gripN, NSK, v(x0, y - 0.006, zb - 0.012), v(xe - 0.004, y, zb - 0.006), 0.0085 * k);
    capsule(gripN, NSK, v(xe - 0.004, y, zb - 0.006), v(xe + 0.001, y + 0.002, zb + 0.003), 0.008 * k);
    capsule(gripN, NSK, v(xe + 0.001, y + 0.002, zb + 0.003), v(hw - 0.0015, y + 0.003, PH_D / 2 + 0.0035), 0.0072 * k);
  });
  capsule(gripN, NSK, v(-0.014, -0.06, zb - 0.014), GRIP_WRIST, 0.026);                                  // the wrist
  return gripN;
}

/* ================= out-partying additions ================= */
/* Mirza's phone hand (ovako-zaradjujes-b v10, world.js mHandFrame/mPhonePose/mHand) generalised: the hand is built FROM the forearm.
   place(WR, FA, eye): WR = the forearm's end (the IK target), FA = the forearm direction, eye = where the screen should face.
   Returns the phone pose; the hand group is placed in the same call. */
const MH_IN = 0.03, MH_PT = 0.015, MH_C = [0.016, 0.1];
function makeFaceHold(SKM, NAILM, o = {}) {
  const MH_EXT = o.ext ?? 0.175, MH_ULN = o.uln ?? 0.175, MH_PHI = o.phi ?? 0.66;
  const hand = new THREE.Group(); scene.add(hand);
  // out-partying v2: smoother capsules for the close POV (10 radial segments; the low-poly 7 read as blobs at 0.4 m)
  const cap = (A, B, r) => { const d = B.clone().sub(A), L = Math.max(0.001, d.length() - 2 * r * 0.6);
    const m = mesh(new THREE.CapsuleGeometry(r, L, 4, o.seg ?? 10), SKM, hand, 0, 0, 0, false);
    m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); return m; };
  const m = V(Math.cos(MH_PHI), -Math.sin(MH_PHI), 0), u = V(Math.sin(MH_PHI), Math.cos(MH_PHI), 0);
  const hw = 404 * PT / 2, zB = MH_PT, zF = MH_PT + PH_D;
  const ph = (px, py, z) => V(MH_C[0], MH_C[1], 0).add(m.clone().multiplyScalar(px)).add(u.clone().multiplyScalar(py)).setZ(z);
  const pl = (P) => { const d = P.clone().setZ(0).sub(V(MH_C[0], MH_C[1], 0)); return [d.dot(m), d.dot(u)]; };
  cap(V(0, -0.032, 0), V(0, 0.014, 0), 0.027).scale.set(1, 1, 0.58);
  const palm = mesh(new THREE.CapsuleGeometry(0.03, 0.022, 3, 8), SKM, hand, 0, 0.042, 0, false); palm.scale.set(1.05, 1, 0.5);
  [[0.0235, 1], [0.008, 1.04], [-0.008, 1], [-0.0235, 0.88]].forEach(([x, k], j) => {
    const K = V(x, 0.078 - 0.004 * Math.abs(j - 1.2), 0.004);
    // v2: slimmer fingers (Ø ≈ 13–14 mm, was 17) with gaps between them; the pads end just past the phone's frame (≈ 3 mm onto
    // the glass), not 4.5 mm in over the time column
    const [kx, ky] = pl(K), r = (o.fingerR ?? 0.0084) * k, tipIn = o.tipIn ?? 0.0045;
    const ey = ky + 0.22 * (kx + hw) + 0.004 * (1.5 - j), r2 = r * (o.fingerR ? 0.93 : 0.95) + 0.0004, r3 = r * (o.fingerR ? 0.89 : 0.86) + 0.0004, s2 = 0.7071;
    const P = [K, ph(-hw + 0.001, ey, zB - r - 0.0002), ph(-hw - s2 * r2, ey + 0.0005, zB - s2 * r2), ph(-hw - r2, ey + 0.001, zB), ph(-hw - r3, ey + 0.002, zF),
      ph(-hw - s2 * r3, ey + 0.0025, zF + s2 * r3), ph(-hw, ey + 0.003, zF + r3 * 0.9), ph(-hw + tipIn, ey + 0.0035, zF + r3 * 0.8)];
    // v2: an even taper around the wrap (no radius steps = no visible rings between the capsules)
    const R = o.fingerR ? [r, r * 0.97, r * 0.95, r * 0.93, r * 0.91, r * 0.89, r * 0.87] : [r, r * 0.95, r * 0.95, r * 0.95, r * 0.86, r * 0.86, r * 0.86];
    for (let i = 0; i < 7; i++) (hand.userData.fingers = hand.userData.fingers || []).push(cap(P[i], P[i + 1], R[i]));   // v3: kept so world.js can thicken them in the hook (v1's Ø)
  });
  if (o.noThumb) { const T0 = V(0.024, 0.014, 0.004), [tx, ty] = pl(T0);   // out-partying: the thumb is built + moved by lib/world.js
    const PQ = new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), -MH_PHI), PP = V(MH_C[0], MH_C[1], MH_PT + PH_D / 2);
    return { hand, place: placeFn(PQ, PP), thumbRoot: V(tx, ty, T0.z - (MH_PT + PH_D / 2)) }; }
  const T0 = V(0.024, 0.014, 0.004), [, ty] = pl(T0), q1 = 0.0112, q2 = 0.0098, q3 = 0.0088 + 0.0004, s3 = 0.7071;
  const TP = [T0, ph(hw + q1 + 0.0004, ty + 0.03, zB + PH_D / 2), ph(hw + q2 + 0.0004, ty + 0.05, zB + PH_D / 2 + 0.001), ph(hw + q3, ty + 0.056, zF),
    ph(hw + s3 * q3, ty + 0.06, zF + s3 * q3), ph(hw, ty + 0.064, zF + q3), ph(hw - 0.005, ty + 0.07, zF + q3)];
  const TR = [0.0118, 0.0098, 0.0088, 0.0088, 0.0088, 0.0088];
  for (let i = 0; i < 6; i++) cap(TP[i], TP[i + 1], TR[i]);
  { const T2 = TP[5], T3 = TP[6]; const n = mesh(new THREE.BoxGeometry(0.007, 0.009, 0.002), NAILM, hand, 0, 0, 0, false);
    n.position.copy(T3.clone().lerp(T2, 0.3)).setZ(zF + q3 + 0.0082); n.quaternion.setFromUnitVectors(V(0, 1, 0), T3.clone().sub(T2).setZ(0).normalize()); }
  const PQ = new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), -MH_PHI), PP = V(MH_C[0], MH_C[1], MH_PT + PH_D / 2);
  return { hand, place: placeFn(PQ, PP) };
  function placeFn(PQ, PP) { return function place(WR, FA, eye) {
    const y0 = FA.clone().normalize(), Wp = WR.clone().add(y0.clone().multiplyScalar(MH_IN));
    const e = eye.clone().sub(Wp).normalize(), z0 = e.sub(y0.clone().multiplyScalar(e.dot(y0))).normalize(), x0 = y0.clone().cross(z0).normalize();
    const q0 = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x0, y0, z0));
    const q = q0.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-MH_EXT, 0, MH_ULN, "XYZ")));
    hand.position.copy(Wp); hand.quaternion.copy(q); hand.updateMatrixWorld(true);
    return { pos: Wp.clone().add(PP.clone().applyQuaternion(q)), q: q.clone().multiply(PQ) };
  }; }
}

/* a placeholder screen for the stills: the real Raspored is captured from dizajn.html markup in the build (lib/phones.js +
   tools/capture-screens.mjs). Here: a dark app ground with neutral bars only (no invented copy). */
const screenStub = canvasTex(390, 844, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#141414"); gr.addColorStop(1, "#0b0b0b"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = "rgba(242,239,230,.85)"; rr(g, 24, 70, 150, 22, 6); g.fill();
  for (let i = 0; i < 6; i++) { g.fillStyle = i === 2 ? "rgba(242,239,230,.16)" : "rgba(242,239,230,.07)"; rr(g, 20, 130 + i * 104, w - 40, 88, 18); g.fill();
    g.fillStyle = "rgba(242,239,230,.5)"; rr(g, 40, 156 + i * 104, 90, 14, 5); g.fill(); g.fillStyle = "rgba(242,239,230,.28)"; rr(g, 40, 182 + i * 104, 150, 12, 5); g.fill(); }
});
function stubPhone(ph) { ph.tex.image = screenStub.image; ph.tex.needsUpdate = true; }

/* render one frame with the post pass (DOF + ACES + grade + vignette + grain) */
function shoot(cam, o = {}) {
  camera.up.copy(UP); camera.position.copy(cam.pos); camera.fov = cam.fov; camera.lookAt(cam.look); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  post.uniforms.focus.value = cam.focus ?? camera.position.distanceTo(cam.look); post.uniforms.ap.value = cam.ap ?? 6;
  post.uniforms.gradeA.value.set(...(o.grade || [0.88, 0.97, 1.14])); post.uniforms.gradeB.value.set(...(o.grade || [0.88, 0.97, 1.14]));
  post.uniforms.flood.value = 0; post.uniforms.bloom.value = o.bloom ?? 0.5; post.uniforms.expo.value = o.expo ?? 1.3; post.uniforms.alpha.value = 1;
  renderer.setClearColor(0x0b0b0b, 1);
  renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, camera);
  renderer.setRenderTarget(null); renderer.clear(); renderer.render(postScene, postCam);
}
function allLightsOff() { [sconceL, sconceR, faceLight, phoneLight, goldFill, winLight, homeLamp, homePhone, homeWin].forEach((l) => (l.intensity = 0)); }
const proj = (v) => { const p = v.clone().project(camera); return { x: (p.x + 1) / 2 * W, y: (1 - p.y) / 2 * H }; };

export { THREE, scene, camera, renderer, post, W, H, V, UP, M, mesh, boxMM, canvasTex, rr, rng, clamp, lerp, sm,
  hemi, key, sconceL, sconceR, faceLight, phoneLight, goldFill, winLight, homeLamp, homePhone, homeWin, allLightsOff,
  person, apply, ik, basisQ, capsule, makePhone, makeGrip, makeFaceHold, stubPhone, shoot, proj, PT, PH_D, GRIP_WRIST, rt, postScene, postCam, NSK, NNAIL };

/* the barber (Kenan's look, after hours: no apron) with his phone in the right hand, screen to his eyes.
   o: pose (base pose, apply() format), up = the upper-arm direction from the right shoulder, fa = the forearm direction. */
function barberWithPhone(o) {
  const KEN = person(Object.assign({ skin: 0xa8714c, hairC: 0x16110d, hair: "fade", beard: true, shirt: 0x24262b, pants: 0x2a2d36, lips: 0x7a4030, iris: 0x22150c }, o.look || {}));
  const hold = makeFaceHold(M(0xa8714c), M(0xc99478), o.hold || {}), phone = makePhone(); stubPhone(phone);
  apply(KEN, o.pose);
  const S = KEN.sh[0].getWorldPosition(V(0, 0, 0));
  const E = S.clone().add(o.up.clone().normalize().multiplyScalar(0.29));
  const FA = o.fa.clone().normalize(), WR = E.clone().add(FA.clone().multiplyScalar(0.27));
  const eye = KEN.head.localToWorld(V(0, 0.14, 0.09));
  const pp = hold.place(WR, FA, eye); phone.g.position.copy(pp.pos); phone.g.quaternion.copy(pp.q); phone.g.updateMatrixWorld(true);
  const hands = [WR, o.pose.hands[1]], poles = [E.clone().sub(S.clone().add(WR).multiplyScalar(0.5)).normalize(), (o.pose.poles || [])[1] || V(0.6, -1, -0.5)];
  apply(KEN, Object.assign({}, o.pose, { hands, poles }));
  KEN.arms[0].hand.visible = false;
  return { KEN, phone, pp, eye, hold, E, WR, S };
}
/* QA cameras shared by all directions (?cam=hand|hand2|pov); the caption hides on them */
function qaCams(pp, eye) {
  return { hand: { pos: pp.pos.clone().add(V(0.25, 0.08, 0.35)), look: pp.pos, fov: 30, ap: 0.5 },
    hand2: { pos: pp.pos.clone().add(V(-0.3, 0.12, 0.2)), look: pp.pos, fov: 30, ap: 0.5 },
    pov: { pos: eye.clone(), look: pp.pos, fov: 40, ap: 2 } };
}
function run(cams, KEN, o = {}) {
  const cn = new URLSearchParams(location.search).get("cam") || "hook";
  if (cn !== "hook") document.querySelectorAll(".cap").forEach((e) => (e.style.display = "none"));
  if (cn === "pov") KEN.head.visible = false;
  shoot(cams[cn], o);
  window.__done = true;
}
export { barberWithPhone, qaCams, run };
