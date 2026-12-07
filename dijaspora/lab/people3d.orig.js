/* lib/people3d.js — "Slobodni dani" v2: the PEOPLE (user, round 2: "draw people, as good as possible; draw Mama, more people").
   The series' character kit (pet-minuta / od-6-do-23: Kenan's glasovna head, the one-mesh client head with a sculpted nose, real
   hands with three-bone fingers, two-bone IK arms) + new: women's hair (a bob, long hair), a party hat, a paper crown, glasses,
   pearls, earrings, cardigans; SEATED bodies; portrait busts (rendered once into the overlay's avatar pictures).
   initPeople(ctx) → { makePerson, makeBust, faceSet, blink, MP }. Everything stays a pure function of t (seeded randomness). */
export function initPeople(ctx) {
  const { THREE, rbox, canvasTex, noiseFill, rng } = ctx;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, p) => a + (b - a) * p;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  function mesh(geo, mat, x = 0, y = 0, z = 0, parent, shadow = true) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m; }

  /* ---------- surface detail ---------- */
  const strands = canvasTex(256, 256, (g, w, h) => { const r = rng(61); g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const x = r() * w, y = r() * h; g.strokeStyle = r() > 0.5 ? "rgba(255,255,255,.35)" : "rgba(0,0,0,.35)"; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 6, y + 10, x + 2 + r() * 6, y + 22); g.stroke(); } }, { linear: true, repeat: [4, 4] });
  const longStrands = canvasTex(256, 256, (g, w, h) => { const r = rng(67); g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { const x = r() * w; g.strokeStyle = r() > 0.5 ? "rgba(255,255,255,.3)" : "rgba(0,0,0,.35)"; g.lineWidth = 1 + r(); g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 4, h * 0.3, x - 4, h * 0.6, x + 2, h); g.stroke(); } }, { linear: true, repeat: [6, 1] });
  const fuzz = canvasTex(256, 256, (g, w, h) => noiseFill(g, w, h, 63, "#808080", 0.55, 30000, 1), { linear: true, repeat: [7, 7] });
  const weave = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 4) { g.fillStyle = ((x + y) / 4) % 2 ? "rgba(255,255,255,.2)" : "rgba(0,0,0,.2)"; g.fillRect(x, y, 4, 2); } }, { linear: true, repeat: [8, 8] });
  /* dijaspora: a puffer jacket's quilted bands (soft horizontal ridges) */
  const pufferBump = canvasTex(256, 256, (g, w, h) => { for (let y = 0; y < h; y++) { const u = (y % 32) / 32, v = Math.round(128 + 110 * Math.sin(u * Math.PI) - 20); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, y, w, 1); } }, { linear: true, repeat: [1, 7] });
  const knitBump = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4, y + 7); g.lineTo(x + 8, y); g.stroke(); } }, { linear: true, repeat: [9, 9] });

  /* ---------- materials ---------- */
  const skinMat = (hex) => new THREE.MeshPhysicalMaterial({ color: hex, roughness: 0.55, sheen: 0.3, sheenColor: new THREE.Color(0xffd0b8) });
  const hairMat = (hex, long = false) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.55, bumpMap: long ? longStrands : strands, bumpScale: 1.2, side: THREE.DoubleSide });
  const cloth = (hex, kind = "weave", rough = 0.9) => kind === "puffer" ? new THREE.MeshPhysicalMaterial({ color: hex, roughness: 0.42, sheen: 0.4, sheenColor: new THREE.Color(0xffffff), clearcoat: 0.25, clearcoatRoughness: 0.5, bumpMap: pufferBump, bumpScale: 1.3 })
    : new THREE.MeshStandardMaterial({ color: hex, roughness: rough, bumpMap: kind === "knit" ? knitBump : weave, bumpScale: kind === "knit" ? 1.4 : 0.35 });
  const MP = {
    skin: skinMat(0xc99a80),
    hair: hairMat(0x2b1d14),
    beard: new THREE.MeshStandardMaterial({ color: 0x3a2a1e, roughness: 0.9, bumpMap: strands, bumpScale: 1.2 }),
    eye: new THREE.MeshPhysicalMaterial({ color: 0x2a1a10, roughness: 0.1, clearcoat: 1 }),
    sclera: new THREE.MeshPhysicalMaterial({ color: 0xf4efe8, roughness: 0.25, clearcoat: 0.6 }),
    glint: new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }),
    mouth: new THREE.MeshStandardMaterial({ color: 0x3a1410, roughness: 0.8 }),
    lips: new THREE.MeshStandardMaterial({ color: 0x8a2f32, roughness: 0.45 }),
    shoe: new THREE.MeshPhysicalMaterial({ color: 0x2a1a10, roughness: 0.35, clearcoat: 0.7 }),
    sneaker: new THREE.MeshStandardMaterial({ color: 0xeeeeea, roughness: 0.6 }),
    rims: new THREE.MeshStandardMaterial({ color: 0x1c1614, roughness: 0.35, metalness: 0.3 }),
    goldRims: new THREE.MeshStandardMaterial({ color: 0xc9a15a, roughness: 0.3, metalness: 0.9 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xd9a74a, roughness: 0.28, metalness: 0.95 }),
    pearl: new THREE.MeshPhysicalMaterial({ color: 0xf6efe4, roughness: 0.18, clearcoat: 1, sheen: 0.6, sheenColor: new THREE.Color(0xffe8f0) }),
    greyMous: new THREE.MeshStandardMaterial({ color: 0xbdb6ac, roughness: 0.9, bumpMap: strands, bumpScale: 1.2 }),
    phone: new THREE.MeshPhysicalMaterial({ color: 0x1b1b1f, roughness: 0.25, metalness: 0.6, clearcoat: 1 }),
  };
  const M = MP;
  const buzzMat = () => new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.92, bumpMap: fuzz, bumpScale: 0.9 });
  /* the party hat's stripes + the paper crown's zig-zag */
  const hatTex = (a, b) => canvasTex(256, 256, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); g.fillStyle = b; for (let k = -4; k < 12; k++) { g.beginPath(); g.moveTo(k * 40, h); g.lineTo(k * 40 + 18, h); g.lineTo(k * 40 + 18 + 120, 0); g.lineTo(k * 40 + 120, 0); g.fill(); } const r = rng(5); for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(255,255,255,.85)"; g.beginPath(); g.arc(r() * w, r() * h, 3 + r() * 3, 0, 7); g.fill(); } });
  const crownAlpha = canvasTex(512, 128, (g, w, h) => { g.fillStyle = "#000"; g.fillRect(0, 0, w, h); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(0, h); const n = 8; for (let i = 0; i <= n; i++) { const x = (i / n) * w; g.lineTo(x, i % 2 ? 6 : 58); } g.lineTo(w, h); g.fill(); }, { linear: true });
  const crownMat = new THREE.MeshStandardMaterial({ color: 0xe2b24f, roughness: 0.32, metalness: 0.85, alphaMap: crownAlpha, alphaTest: 0.5, transparent: false, side: THREE.DoubleSide });

  /* ---------- the series kit (pet-minuta/lib/shop3d.js, verbatim but for o.jaw + o.mouthMat) ---------- */
  function setLimb(m, a, b, len0) { const d = new THREE.Vector3().subVectors(b, a), len = d.length(); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); m.scale.set(1, len / len0, 1); }
  function capsuleBetween(a, b, r, mat, parent) {
    const d = new THREE.Vector3().subVectors(b, a), len = d.length();
    const m = mesh(new THREE.CapsuleGeometry(r, Math.max(0.001, len), 8, 16), mat, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, parent);
    m.quaternion.setFromUnitVectors(v3(0, 1, 0), d.normalize()); return m;
  }
  const MOUTH_OPEN = new THREE.MeshStandardMaterial({ map: canvasTex(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h * 0.44, 3, w / 2, h / 2, w / 2);
    gr.addColorStop(0, "#080202"); gr.addColorStop(0.6, "#1a0605"); gr.addColorStop(0.82, "#2a100d"); gr.addColorStop(0.94, "#4a2a22"); gr.addColorStop(1, "rgba(74,42,34,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(w / 2, h / 2, w / 2, 0, Math.PI * 2); g.fill(); }), transparent: true, roughness: 0.95, metalness: 0,
    polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, depthWrite: false });
  // v11: the eyelids = the skin a touch darker, matte, no sheen (the sheen caught the light: a pale crescent over the eyes in the close-up)
  const _lidMats = new Map();
  const lidMat = (SK) => { if (!_lidMats.has(SK)) _lidMats.set(SK, new THREE.MeshStandardMaterial({ color: SK.color.clone().multiplyScalar(0.9), roughness: 0.8 })); return _lidMats.get(SK); };
  /* od-6-do-23 v4 (user: "I don't like the round ball nose"): a sculpted nose for Kenan — ONLY the nose changes, the rest of his glasovna
     head stays identical. One smooth piece (a deformed sphere, sunk into the face so it grows out of it): a narrow bridge rising from
     between the brows, widening + coming forward to a rounded, defined tip that tucks under; two soft nostril wings beside the tip. */
  function makeNose(HD, SK) {
    const g = new THREE.SphereGeometry(1, 48, 40), P = g.attributes.position;
    const Y0 = 0.148, Y1 = 0.083, ZB = 0.094;   // top of the bridge (between the brows), bottom of the tip, the sunk-in back plane
    for (let i = 0; i < P.count; i++) {
      const ux = P.getX(i), uy = P.getY(i), uz = P.getZ(i);
      const t = (1 - uy) / 2;                                   // 0 = the top of the bridge … 1 = under the tip
      const back = 1 - (uz + 1) / 2;                            // 1 at the back (against the face) … 0 at the front ridge
      const flare = 0.0072 * Math.exp(-(((t - 0.86) / 0.085) ** 2)) * Math.pow(back, 1.4);   // the nostril wings, grown out of the same mesh
      const w = 0.0066 + 0.0066 * Math.pow(t, 1.3) + 0.0022 * Math.exp(-(((t - 0.82) / 0.1) ** 2)) + flare;   // narrow bridge → a rounder tip
      const tip = Math.exp(-(((t - 0.8) / 0.16) ** 2));
      const d = 0.0135 + 0.0135 * Math.pow(t, 1.5) * (t > 0.86 ? 1 - (t - 0.86) / 0.14 * 0.55 : 1) + 0.003 * tip;   // forward depth
      P.setXYZ(i, ux * w, lerp(Y0, Y1, t), ZB + (uz + 1) / 2 * d);
    }
    g.computeVertexNormals();
    mesh(g, SK, 0, 0, 0, HD);
  }
  /* KENAN's head = the glasovna head, byte for byte (od-6-do-23 v3, user: "our barber must look like he always did"). The v2 one-mesh
     head (below) is for the CLIENTS only. */
  function makeHead(parent, o = {}) {
    const SK = o.skin || M.skin, HR = o.hair || M.hair, BD = o.beard === false ? null : M.beard;
    const HD = new THREE.Group(); parent.add(HD);
    // v9: ONE head mesh (the skull and the jaw were two spheres: a visible seam line across the face) — a smooth union of the two
    // ellipsoids, sampled along rays from the skull's centre, so the cheeks flow into the jaw with no crease
    {
      const O = v3(0, 0.11, 0), RA = v3(0.105 * 0.92, 0.105 * 1.08, 0.105), CB = v3(0, 0.055, 0.02), RB = v3(0.085 * 0.95, 0.085 * 0.8, 0.085 * 0.95);
      const g = new THREE.SphereGeometry(1, 72, 54), Pp = g.attributes.position, d = new THREE.Vector3(), oc = new THREE.Vector3().subVectors(O, CB);
      for (let i = 0; i < Pp.count; i++) {
        d.set(Pp.getX(i), Pp.getY(i), Pp.getZ(i)).normalize();
        const tA = 1 / Math.sqrt((d.x / RA.x) ** 2 + (d.y / RA.y) ** 2 + (d.z / RA.z) ** 2);
        const a = (d.x / RB.x) ** 2 + (d.y / RB.y) ** 2 + (d.z / RB.z) ** 2, b = 2 * (oc.x * d.x / RB.x ** 2 + oc.y * d.y / RB.y ** 2 + oc.z * d.z / RB.z ** 2);
        const cc = (oc.x / RB.x) ** 2 + (oc.y / RB.y) ** 2 + (oc.z / RB.z) ** 2 - 1, disc = b * b - 4 * a * cc;
        const tB = disc > 0 ? (-b + Math.sqrt(disc)) / (2 * a) : 0, k = 0.014;
        const r = (tA + tB + Math.sqrt((tA - tB) ** 2 + k * k)) / 2;   // a smooth max (no crease)
        Pp.setXYZ(i, d.x * r, d.y * r, d.z * r);
      }
      g.computeVertexNormals();
      mesh(g, SK, O.x, O.y, O.z, HD);
    }
    if (BD) {
      const beard = mesh(new THREE.SphereGeometry(0.089, 32, 24, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), BD, 0, 0.06, 0.02, HD); beard.scale.set(0.96, 0.85, 0.98);
      const mo = mesh(new THREE.CapsuleGeometry(0.009, 0.05, 4, 12), BD, 0, 0.082, 0.1055, HD); mo.rotation.z = Math.PI / 2; mo.scale.set(1, 1, 0.8);
    }
    // v8 (user: "the hair has a few different layers… make it ONE layer, like a buzz cut"): one smooth shell that hugs the skull
    // (same centre + ellipsoid as the skull, 3.5 mm proud), the hairline high at the front, lower over the ears and the nape (a sphere
    // cap tilted back BEFORE the skull's scale, so it stays concentric); the colour softens toward the skin at the edge (a natural
    // hairline), a fine short-hair texture (bump). No quiff, no side pieces.
    {
      const R = 0.1066, TE = 1.37, TILT = -0.394;   /* v11: the shell ENDS at the hairline (its skin-coloured fringe rendered without the skin's sheen: an orange band) */   // cap edge angle + tilt: front edge y' ≈ 0.51 R (above the brows), nape ≈ −0.25 R
      const g = new THREE.SphereGeometry(R, 56, 30, 0, Math.PI * 2, 0, TE);
      const P = g.attributes.position, col = [], base = new THREE.Color(o.buzz || 0x150e09), sk = SK.color.clone();
      for (let i = 0; i < P.count; i++) { const yn = P.getY(i) / R, edge = clamp((0.3 - yn) / 0.1); const cc = base.clone().lerp(sk, 0.02 + 0.38 * Math.pow(edge, 1.3)); /* v11: a crisp, narrow hairline (the wide fade read as a pale band) */ col.push(cc.r, cc.g, cc.b); }   // v9: the hairline fades INTO the skin (no hard cap edge)
      g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
      g.rotateX(TILT);
      const hair = mesh(g, buzzMat(), 0, 0.11, 0, HD); hair.scale.set(0.92, 1.08, 1.0);
    }
    [-1, 1].forEach((s) => { const ear = mesh(new THREE.SphereGeometry(0.022, 16, 12), SK, s * 0.098, 0.1, -0.005, HD); ear.scale.set(0.45, 1, 0.8); });
    makeNose(HD, SK);   // v4: the sculpted nose (was a ball: SphereGeometry 0.02 at 0, 0.098, 0.103)
    // eyes: dark glossy dots that squash shut (scale.y = openness); the upper lid = a skin lid that slides down over each eye;
    // brows that sink as he gets sleepy and jump when he jolts awake
    const eyes = [], lids = [], brows = [];
    [-1, 1].forEach((s) => {
      { const E = new THREE.Group(); E.position.set(s * 0.034, 0.122, 0.094); HD.add(E);   // v5: real eyes (white + iris + a catchlight)
        mesh(new THREE.SphereGeometry(0.0125, 20, 14), M.sclera, 0, 0, 0, E, false).scale.set(1, 0.8, 0.5);
        mesh(new THREE.SphereGeometry(0.0074, 18, 12), M.eye, 0, -0.0005, 0.0056, E, false).scale.set(1, 1, 0.45);
        mesh(new THREE.SphereGeometry(0.0019, 8, 6), M.glint, 0.0026, 0.0026, 0.0092, E, false);
        eyes.push(E); }
      const lid = mesh(new THREE.SphereGeometry(0.0135, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), lidMat(SK), s * 0.034, 0.122, 0.092, HD, false);
      lid.rotation.x = -Math.PI / 2; lid.userData.s = s; lids.push(lid);
      const br = mesh(rbox(0.032, 0.008, 0.01, 0.003), o.brow || M.beard, s * 0.036, 0.145, 0.096, HD, false); br.rotation.z = s * -0.12; br.userData.s = s; br.userData.y0 = 0.145; br.userData.rz0 = 0; brows.push(br);
    });
    // the mouth: a soft smile (a torus arc) and an open mouth (a dark oval: the yawn / the snore)
    // v9 (user: "the barber's mouth can be seen through the beard"): the mouth sits IN FRONT of the beard (a few mm proud of its
    // surface, below the moustache, flattened like a decal) — the beard never cuts through it, the moustache stays in front of it
    const MY = BD ? 0.064 : 0.069, MZ = BD ? 0.1095 : 0.1063;   // v10: the client's mouth sat 2.5 mm INSIDE his face (only the smile's ends showed: "fangs")
    const smile = mesh(new THREE.TorusGeometry(0.016, 0.0034, 8, 24, Math.PI), M.mouth, 0, MY + 0.006, MZ, HD, false); smile.rotation.z = Math.PI; smile.scale.z = 0.35;
    // v10 (user: the open mouth read as a RED BALL sticking out of the beard): a flat, recessed-looking opening — a dark oval decal
    // (black-brown core → a soft lip edge) lying on the beard's surface, no volume, drawn over the beard (polygon offset, no z-fight)
    const open = mesh(new THREE.CircleGeometry(0.0145, 40), MOUTH_OPEN, 0, MY - 0.002, BD ? 0.1083 : 0.1057, HD, false); open.scale.set(1, 0.2, 1); open.renderOrder = 2;
    // v5: a neutral mouth (a soft line) when he is neither smiling nor yawning
    const neutral = mesh(new THREE.CapsuleGeometry(0.0028, 0.02, 4, 10), M.mouth, 0, MY, MZ, HD, false); neutral.rotation.z = Math.PI / 2; neutral.scale.set(1, 1, 0.55);
    eyes.forEach((e) => (e.userData.p = e.position.clone()));
    return { HD, eyes, lids, brows, smile, open, neutral, lidBase: 0 };
  }
  /* od-6-do-23 v2 (user: "the hair reads as a separate cap on the skull, the nose is a ball, the face looks odd"): the WHOLE head is
     ONE mesh now. The skull + jaw union (as v9), sculpted by displacement along the rays: a real nose (a bridge that grows out of the
     brow, a rounded tip, two nostril wings), shallow eye sockets under a soft brow ridge. The buzz cut + the beard are PAINTED onto that
     same mesh (vertex colours, soft hairline / beard line, a few mm of volume) — no shell, no cap edge, nothing floating. Ears are
     proper ear shapes (rim + a darker bowl), angled back. Eyes sit IN the sockets (placed from the sculpted surface), relaxed lids. */
  const SCLERA2 = new THREE.MeshStandardMaterial({ color: 0xece6dc, roughness: 0.38 }), BROW2 = new THREE.MeshStandardMaterial({ color: 0x1c130c, roughness: 0.9 });
  function makeHeadClient(parent, o = {}) {
    const SK = o.skin || M.skin, BD = o.beard !== false;
    const HD = new THREE.Group(); parent.add(HD);
    const skinC = SK.color.clone(), hairC = new THREE.Color(o.buzz || 0x120c08), beardC = new THREE.Color(0x1f150e);
    const sst = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
    const gauss = (x, s) => Math.exp(-(x / s) * (x / s));
    const O = v3(0, 0.11, 0), RA = v3(0.105 * 0.92, 0.105 * 1.08, 0.105), CB = v3(0, 0.055, 0.02), RB = v3(0.085 * 0.95 * (o.jaw || 1), 0.085 * 0.8 * (o.jaw || 1), 0.085 * 0.95 * (o.jaw || 1));
    const oc = new THREE.Vector3().subVectors(O, CB);
    const base = (d) => {   // the smooth skull ∪ jaw radius along the unit direction d (from O)
      const tA = 1 / Math.sqrt((d.x / RA.x) ** 2 + (d.y / RA.y) ** 2 + (d.z / RA.z) ** 2);
      const a = (d.x / RB.x) ** 2 + (d.y / RB.y) ** 2 + (d.z / RB.z) ** 2, b = 2 * (oc.x * d.x / RB.x ** 2 + oc.y * d.y / RB.y ** 2 + oc.z * d.z / RB.z ** 2);
      const cc = (oc.x / RB.x) ** 2 + (oc.y / RB.y) ** 2 + (oc.z / RB.z) ** 2 - 1, disc = b * b - 4 * a * cc;
      const tB = disc > 0 ? (-b + Math.sqrt(disc)) / (2 * a) : 0, k = 0.014;
      return (tA + tB + Math.sqrt((tA - tB) ** 2 + k * k)) / 2;
    };
    // the hairline (HD y) as a function of the angle round the head (0 = the face, ±π/2 = over the ears, π = the nape)
    const hairY = (phi, x) => { const a = Math.abs(phi);
      return a < Math.PI / 2 ? lerp(0.163 + 0.012 * (Math.abs(x) / 0.07) ** 2, 0.128, sst(0.35, 1.45, a)) : lerp(0.13, 0.05, sst(Math.PI / 2, Math.PI * 0.86, a)); };
    // the beard line (cheek → sideburn); the beard lives in front of the ears only
    const beardY = (phi) => { const a = Math.abs(phi); return a < 0.3 ? lerp(0.083, 0.078, a / 0.3) : a < 0.62 ? lerp(0.078, 0.071, (a - 0.3) / 0.32) : a < 1.0 ? lerp(0.071, 0.088, (a - 0.62) / 0.38) : lerp(0.088, 0.15, sst(1.0, 1.42, a)); };
    const g = new THREE.SphereGeometry(1, 168, 126), P = g.attributes.position, d = new THREE.Vector3(), col = [], PAINT = [];
    for (let i = 0; i < P.count; i++) {
      d.set(P.getX(i), P.getY(i), P.getZ(i)).normalize();
      let r = base(d);
      const x = d.x * r, y = O.y + d.y * r, z = d.z * r, ax = Math.abs(x), phi = Math.atan2(x, z), front = sst(0.35, 0.7, d.z);
      // the nose: a bridge from between the brows (narrow) widening to a rounded tip, the underside tucks back; two nostril wings
      if (front > 0) {
        const w = lerp(0.0075, 0.0125, sst(0.132, 0.096, y));
        const prof = y > 0.134 ? 0 : y > 0.094 ? lerp(0.003, 0.025, Math.pow((0.134 - y) / 0.04, 1.35)) : y > 0.08 ? 0.025 * (1 - sst(0.094, 0.08, y)) : 0;
        let nose = prof * gauss(ax, w);
        nose += 0.011 * gauss(ax - 0.0145, 0.0068) * gauss(y - 0.0865, 0.0062);   // the wings
        // the brow ridge + the eye sockets
        nose += 0.0028 * gauss(y - 0.139, 0.008) * (1 - sst(0.05, 0.075, ax)) - 0.0042 * gauss(ax - 0.034, 0.015) * gauss(y - 0.12, 0.011);
        // the cheekbones (a soft fullness under the eyes, out to the side)
        nose += 0.0025 * gauss(ax - 0.052, 0.018) * gauss(y - 0.098, 0.014);
        r += nose * front;
      }
      // paint: the buzz cut (soft hairline) + the beard (soft line, a little volume, thinner round the mouth)
      const hy = hairY(phi, x);
      let hm = sst(hy - 0.004, hy + 0.009, y);
      // o.bald: an old man's horseshoe: the crown + the receded front are skin, grey hair stays round the sides + the back
      if (o.noHair) hm = 0;
      if (o.bald) hm *= 1 - Math.max(sst(0.6, 0.76, d.y), sst(0.12, 0.45, d.z) * sst(0.32, 0.55, d.y));
      let bm = 0;
      if (BD && Math.abs(phi) < 1.5) {
        const by = beardY(phi);
        bm = (1 - sst(by - 0.006, by + 0.004, y)) * (1 - sst(1.36, 1.5, Math.abs(phi)));
        if (Math.abs(phi) > 1.0) bm = Math.max(bm, (1 - sst(1.36, 1.5, Math.abs(phi))) * sst(0.06, 0.07, y) * (1 - sst(hy - 0.004, hy + 0.004, y)) * sst(1.0, 1.15, Math.abs(phi)));
        // the lips stay clear: a small skin gap round the mouth opening
        const lip = gauss(x, 0.014) * gauss(y - 0.0575, 0.003) * front;
        bm *= 1 - 0.6 * lip;
        r += 0.0042 * bm * (1 - 0.7 * gauss(x, 0.02) * gauss(y - 0.063, 0.008));
      }
      r += 0.0012 * hm;
      P.setXYZ(i, d.x * r, d.y * r, d.z * r);
      const nostril = front * gauss(ax - 0.0085, 0.005) * gauss(y - 0.0815, 0.003);   // the nostrils (a shadowed tuck under the tip)
      const cc = skinC.clone().multiplyScalar(1 - 0.45 * nostril).lerp(hairC, 0.93 * hm * (o.paint ?? 1)).lerp(beardC, 0.95 * bm);
      col.push(cc.r, cc.g, cc.b);
      PAINT.push(hm, bm, nostril);
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    g.computeVertexNormals();
    const HM = SK.clone(); HM.color.set(0xffffff); HM.vertexColors = true; HM.sheen = 0; HM.roughness = o.shiny ? 0.26 : 0.7; HM.specularIntensity = o.shiny ? 0.9 : 0.3; if (o.shiny) { HM.clearcoat = 0.6; HM.clearcoatRoughness = 0.25; }   // (no sheen: its skin-pink rim light ignored the painted hair and turned the buzz cut tan)
    const skull = mesh(g, HM, O.x, O.y, O.z, HD);
    /* 37 frizura: repaint the scalp (k = how dark the painted buzz cut is: 1 = a fresh buzz, ~0.3 = shaved, stubble only) */
    let paintK = o.paint ?? 1;
    const setPaint = (k) => { if (Math.abs(k - paintK) < 1e-4) return; paintK = k; const C = g.attributes.color, cc = new THREE.Color();
      for (let i = 0; i < P.count; i++) { const hm = PAINT[3 * i], bm = PAINT[3 * i + 1], ns = PAINT[3 * i + 2];
        cc.copy(skinC).multiplyScalar(1 - 0.45 * ns).lerp(hairC, 0.93 * hm * k).lerp(beardC, 0.95 * bm); C.setXYZ(i, cc.r, cc.g, cc.b); }
      C.needsUpdate = true; };
    /* 37 frizura: real HAIR with a length (o.hairLen, metres of volume). ONE shell, no layers, no edge: it is the same smooth skull
       surface pushed out where the hair grows and sunk 6 mm INTO the head everywhere else, so it grows out of the scalp along a soft
       hairline. Thicker on top, a soft fringe falling over the forehead (deeper the longer it is), messy tufts (seeded noise ×
       o.messy). setHair(L) re-shapes it for every visit (shorter each Saturday); L = 0 hides it (the painted buzz cut shows). */
    let shell = null, hairL = -1;
    const SHV = 140, SHH = 100;
    const setHair = (L) => {
      if (Math.abs(L - hairL) < 1e-5) return; hairL = L;
      if (!(L > 0.0005)) { if (shell) shell.visible = false; return; }
      if (!shell) { shell = mesh(new THREE.SphereGeometry(1, SHV, SHH), o.hairM || hairMat(o.buzz || 0x2a1c12), O.x, O.y, O.z, HD); shell.material.side = THREE.FrontSide; }
      shell.visible = true;
      const SP = shell.geometry.attributes.position, mess = o.messy ?? 0.5, dd = new THREE.Vector3(), u = new THREE.SphereGeometry(1, SHV, SHH).attributes.position;
      for (let i = 0; i < SP.count; i++) {
        dd.set(u.getX(i), u.getY(i), u.getZ(i)).normalize();
        const r = base(dd), x = dd.x * r, y = O.y + dd.y * r, phi = Math.atan2(x, dd.z * r), front = sst(0.35, 0.7, dd.z);
        const hyS = hairY(phi, x) - 0.75 * L * gauss(phi, 0.62) + 0.004;
        const m = sst(hyS - 0.003, hyS + 0.012, y);
        const top = sst(-0.15, 0.85, dd.y);
        let n = 1.1 * Math.sin(dd.x * 9.1 + 1.7) * Math.sin(dd.y * 7.3 + 0.4) * Math.sin(dd.z * 8.7 + 2.9) + 0.35 * Math.sin(dd.x * 21 + dd.z * 17 + 0.5) * Math.sin(dd.y * 19 + 1.1);
        // soft clumps (low frequency, rounded), not spikes: thick hair that has grown out, a little messy on top
        n = 0.75 * n + 0.6 * Math.pow(Math.max(0, Math.sin(dd.x * 11 + 3.1) * Math.sin(dd.z * 10 + 0.7) * Math.sin(dd.y * 6 + 0.2)), 1.5) * top;
        n = clamp(n, -0.45, 0.8);
        const vol = L * (0.32 + 0.68 * top) * (1 + mess * n) * (1 - 0.35 * front * (1 - top));
        const rr = r + (0.0016 + vol) * m - 0.006 * (1 - m);
        SP.setXYZ(i, dd.x * rr, dd.y * rr, dd.z * rr);
      }
      SP.needsUpdate = true; shell.geometry.computeVertexNormals(); shell.geometry.computeBoundingSphere();
    };
    if (o.hairLen) setHair(o.hairLen);
    // the sculpted surface's front z at (x, y) (HD coords): eyes, brows + the mouth are placed ON it
    const surfZ = (sx, sy) => { let best = -1, bd = 1e9; for (let i = 0; i < P.count; i++) { const px = P.getX(i), py = P.getY(i) + O.y, pz = P.getZ(i); if (pz < 0.05) continue; const dd = (px - sx) ** 2 + (py - sy) ** 2; if (dd < bd) { bd = dd; best = pz; } } return best; };
    // the ears: a rim (a flattened, tilted ellipsoid) + a darker bowl, angled back, the lobe a touch lower
    [-1, 1].forEach((s) => {
      const E = new THREE.Group(); E.position.set(s * 0.097, 0.106, -0.014); E.rotation.set(0.12, s * 0.5, s * 0.1); HD.add(E);
      mesh(new THREE.SphereGeometry(0.028, 24, 18), SK, s * 0.008, 0, 0, E).scale.set(0.36, 1.0, 0.64);
      mesh(new THREE.SphereGeometry(0.015, 18, 12), lidMat(SK), s * 0.0125, 0.002, 0.003, E, false).scale.set(0.25, 1.05, 0.68);
    });
    const eyes = [], lids = [], brows = [];
    const EY = 0.118, EX = 0.033, ez = surfZ(EX, EY);
    [-1, 1].forEach((s) => {
      { const E = new THREE.Group(); E.position.set(s * EX, EY, ez - 0.0035); HD.add(E);
        mesh(new THREE.SphereGeometry(0.0122, 20, 14), SCLERA2, 0, 0, 0, E, false).scale.set(1, 0.8, 0.5);
        mesh(new THREE.SphereGeometry(0.0068, 18, 12), M.eye, 0, -0.0006, 0.0061, E, false).scale.set(1, 1, 0.42);
        mesh(new THREE.SphereGeometry(0.0015, 8, 6), M.glint, 0.0022, 0.0018, 0.0093, E, false);
        eyes.push(E); }
      const lid = mesh(new THREE.SphereGeometry(0.0138, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), lidMat(SK), s * EX, EY, ez - 0.0055, HD, false);
      lid.rotation.x = -Math.PI / 2; lid.userData.s = s; lids.push(lid);
      const bz = surfZ(s * 0.035, 0.137);
      const br = mesh(new THREE.CapsuleGeometry(0.0042, 0.022, 4, 10), o.brow || BROW2, s * 0.035, 0.137, bz + 0.001, HD, false); br.rotation.z = Math.PI / 2 + s * -0.12; br.scale.set(1, 1, 0.5); br.userData.s = s; br.userData.y0 = 0.137; br.userData.rz0 = Math.PI / 2; brows.push(br);
    });
    const MY = 0.0625, MZ = surfZ(0, MY) + 0.0012;
    const smile = mesh(new THREE.TorusGeometry(0.015, 0.0031, 8, 24, Math.PI), o.mouthMat || M.mouth, 0, MY + 0.0055, MZ, HD, false); smile.rotation.z = Math.PI; smile.scale.z = 0.35;
    const open = mesh(new THREE.CircleGeometry(0.0145, 40), MOUTH_OPEN, 0, MY - 0.002, MZ - 0.0008, HD, false); open.scale.set(1, 0.2, 1); open.renderOrder = 2;
    const neutral = mesh(new THREE.CapsuleGeometry(0.0026, 0.019, 4, 10), o.mouthMat || M.mouth, 0, MY, MZ, HD, false); neutral.rotation.z = Math.PI / 2; neutral.scale.set(1, 1, 0.55);
    eyes.forEach((e) => (e.userData.p = e.position.clone()));
    /* dedo-hamo: an old man's white moustache (a soft chain of flattened ellipsoids ON the sculpted surface, between the nose and the
       mouth, thicker in the middle, drooping at the ends) + a pair of glasses (thin dark rims, a bridge, end-pieces that wrap back,
       temples to the ears). GLS is its own group so the glasses can slide up the nose. */
    if (o.mous) {
      const N = 15;
      for (let k = 0; k < N; k++) {
        const u = k / (N - 1) * 2 - 1, x = u * 0.029, y = 0.0738 - 0.0085 * u * u - 0.003 * Math.pow(Math.abs(u), 3), rr = 0.0062 * (1 - 0.45 * u * u);
        const m = mesh(new THREE.SphereGeometry(rr, 14, 10), o.mous, x, y, surfZ(x, y) + rr * 0.35, HD, false); m.scale.set(1.35, 0.95, 0.62); m.rotation.z = -0.5 * u;
      }
    }
    let GLS = null;
    if (o.glasses) {
      GLS = new THREE.Group(); HD.add(GLS);
      const GZ = ez + 0.0125, nz = surfZ(0, 0.121) + 0.003, rod = (a, b, r = 0.0014) => capsuleBetween(a, b, r, o.glasses, GLS);
      [-1, 1].forEach((s) => {
        const rim = mesh(new THREE.TorusGeometry(0.0175, 0.0017, 8, 48), o.glasses, s * 0.0355, 0.1195, GZ, GLS, false); rim.scale.set(1.18, 0.84, 1);
        rod(v3(s * 0.0565, 0.1215, GZ - 0.001), v3(s * 0.093, 0.123, GZ - 0.04));
        rod(v3(s * 0.093, 0.123, GZ - 0.04), v3(s * 0.1, 0.118, -0.03));
      });
      rod(v3(-0.0145, 0.1225, Math.max(GZ, nz)), v3(0.0145, 0.1225, Math.max(GZ, nz)));
    }
    /* 37 frizura: eyelashes (a fine dark arc on each upper lid's rim, it blinks with the lid, a small flick at the outer corner) */
    if (o.lashes) lids.forEach((lid) => { const s = lid.userData.s;
      const a = mesh(new THREE.TorusGeometry(0.0141, 0.0011, 6, 28, Math.PI), o.lashes, 0, 0.0004, 0, lid, false); a.rotation.x = Math.PI / 2; a.scale.set(1.04, 1.04, 1);
      const fl = mesh(new THREE.CapsuleGeometry(0.0008, 0.0045, 3, 6), o.lashes, s * 0.0138, 0.001, 0.003, lid, false); fl.rotation.set(0, 0, s * -0.9); });
    /* 37 frizura: blush (two soft pink discs on the cheeks; opacity driven per frame through blushMat) */
    let blushMat = null;
    if (o.blush) {
      blushMat = new THREE.MeshBasicMaterial({ map: canvasTex(64, 64, (gg) => { const gr = gg.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)"); gg.fillStyle = gr; gg.fillRect(0, 0, 64, 64); }),
        color: new THREE.Color(o.blush), transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
      [-1, 1].forEach((s) => { const bx = s * 0.047, by = 0.094, bz = surfZ(bx, by); const b = mesh(new THREE.CircleGeometry(0.019, 24), blushMat, bx, by, bz + 0.0012, HD, false); b.rotation.y = s * 0.55; b.scale.set(1.25, 0.8, 1); b.renderOrder = 3; });
    }
    return { HD, eyes, lids, brows, smile, open, neutral, skull, lidBase: 0.7, ez, GLS, setHair, setPaint, blushMat, get shell() { return shell; } };
  }
  /* v9 (user: "the hand holding the clippers looks bad; on the other hand the thumb doesn't look good"): a real hand. A palm, four
     fingers with three bones each (index → pinky, the index next to the thumb), a two-bone thumb that OPPOSES on the palm side.
     (v8 bug: the thumb sat on the pinky side — mirrored.) Local frame: +z = the fingers, +y = the back of the hand, the thumb on
     −side·x (side −1 = his right hand). grip: 0 = an open, relaxed hand (the thumb alongside the index) … 1 = a power grip around a
     tool lying across the palm (the fingers wrap it, the thumb presses from the other side, pointing along it). */
  function makeHand(parent, side, sc = 1, SKM = M.skin) {
    const Hd = new THREE.Group(); parent.add(Hd);
    const IN = new THREE.Group(); IN.scale.setScalar(sc); Hd.add(IN);
    const palm = mesh(rbox(0.074, 0.03, 0.088, 0.013, 5), SKM, 0, 0, 0.044, IN); palm.scale.set(1, 1, 1);
    mesh(new THREE.SphereGeometry(0.03, 20, 14), SKM, -side * 0.02, -0.004, 0.022, IN).scale.set(0.75, 0.55, 1.05);   // the thumb's ball (thenar)
    const fingers = [];
    [[-0.026, 0.038], [-0.009, 0.043], [0.008, 0.041], [0.025, 0.033]].forEach(([x, len], i) => {
      const r = [0.0088, 0.009, 0.0086, 0.0078][i];
      const K1 = new THREE.Group(); K1.position.set(x * side, -0.001, 0.084 - (i === 3 ? 0.006 : 0)); IN.add(K1);
      const seg = (G, l, rr) => { const m = mesh(new THREE.CapsuleGeometry(rr, l, 5, 12), SKM, 0, 0, l / 2, G); m.rotation.x = Math.PI / 2; };
      const l1 = len * 0.45, l2 = len * 0.31, l3 = len * 0.24;
      seg(K1, l1, r);
      const K2 = new THREE.Group(); K2.position.z = l1; K1.add(K2); seg(K2, l2, r * 0.94);
      const K3 = new THREE.Group(); K3.position.z = l2; K2.add(K3); seg(K3, l3, r * 0.88);
      fingers.push({ K: K1, K2, K3, i });
    });
    const TH = new THREE.Group(); TH.position.set(-side * 0.03, -0.008, 0.02); IN.add(TH);
    { const m = mesh(new THREE.CapsuleGeometry(0.0105, 0.026, 5, 12), SKM, 0, 0, 0.016, TH); m.rotation.x = Math.PI / 2; }
    const T2 = new THREE.Group(); T2.position.z = 0.03; TH.add(T2);
    { const m = mesh(new THREE.CapsuleGeometry(0.0098, 0.018, 5, 12), SKM, 0, 0, 0.012, T2); m.rotation.x = Math.PI / 2; }
    return { Hd, IN, fingers, TH, T2, side };
  }
  const _tq = new THREE.Quaternion(), _tz = new THREE.Vector3(0, 0, 1);
  function orientHand(H, wr, dirZ, upY, curl, grip = 0) {
    const z = dirZ.clone().normalize(), x = new THREE.Vector3().crossVectors(upY, z).normalize(), y = new THREE.Vector3().crossVectors(z, x).normalize();
    H.Hd.position.copy(wr); H.Hd.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
    // the fingers: an open hand is slightly cupped, the pinky curls a bit more; the grip wraps them round the tool
    H.fingers.forEach((f) => { const k = 1 + 0.08 * f.i; f.K.rotation.set(curl * k, 0, 0); f.K2.rotation.x = curl * 1.15 * k; f.K3.rotation.x = curl * 0.75 * k;
      f.K.rotation.y = (1 - grip) * (f.i - 1.5) * 0.03 * H.side; });
    // the thumb: open = alongside the index (forward, a little out, toward the palm); grip = across the palm side, along the tool
    const s = H.side, open = new THREE.Vector3(-s * 0.3, -0.28, 0.91), hold = new THREE.Vector3(-s * 0.86, -0.42, 0.28);
    H.TH.quaternion.setFromUnitVectors(_tz, open.lerp(hold, grip).normalize());
    H.T2.rotation.set(0.25 + 0.35 * grip, 0, 0);
  }


  /* ---------- the face: eyes, lids, brows, mouth (from pet-minuta) ---------- */
  function faceSet(Hh, lid, brow, mouth, smile, eyeDX = 0, eyeDY = 0) {
    Hh.eyes.forEach((e) => { e.scale.y = Math.max(0.12, Math.min(1.15, lid)); e.position.set(e.userData.p.x + eyeDX * 0.006, e.userData.p.y + eyeDY * 0.005, e.userData.p.z); });
    Hh.lids.forEach((l) => { l.rotation.x = -Math.PI / 2 + (Hh.lidBase + (1 - Hh.lidBase) * (1 - Math.min(1, lid))) * 1.45; });
    Hh.brows.forEach((b) => { b.position.y = b.userData.y0 + 0.006 * brow; b.rotation.z = b.userData.rz0 + b.userData.s * (-0.12 + 0.25 * Math.min(0, brow) * -1); });
    Hh.open.scale.set(1 - 0.45 * clamp(mouth - 0.6, 0, 1) - 0.2 * mouth, 0.15 + 1.15 * mouth, 0.42); Hh.open.visible = mouth > 0.04;
    Hh.smile.visible = smile > 0.05; Hh.smile.rotation.z = Math.PI; Hh.smile.scale.set(0.8 + 0.2 * smile, smile, 0.55);
    Hh.neutral.visible = smile <= 0.05 && mouth <= 0.04;
  }
  const blink = (t, per, ph) => (((t + ph) % per) < 0.12 ? 0.1 : 1);

  /* ---------- women's hair: a shell over the skull (its front edge above the brows) + a side sweep; a bob to the jaw, long hair
     to the shoulders (open in front of the face), a bun ---------- */
  function addHair(H, style, mat) {
    const HD = H.HD;
    const R = 0.1165, g = new THREE.SphereGeometry(R, 56, 28, 0, Math.PI * 2, 0, 1.52); g.rotateX(-0.42);
    mesh(g, mat, 0, 0.112, -0.002, HD).scale.set(0.95, 1.08, 1.04);
    const sw = mesh(new THREE.SphereGeometry(0.06, 28, 18), mat, -0.03, 0.198, 0.058, HD); sw.scale.set(1.3, 0.42, 0.85); sw.rotation.set(0.35, 0, 0.32);
    if (style === "bob" || style === "long") {
      const len = style === "bob" ? 0.11 : 0.3, r0 = 0.112, r1 = style === "bob" ? 0.124 : 0.13;
      const cg = new THREE.CylinderGeometry(r0, r1, len, 56, 10, true, 1.0, Math.PI * 2 - 2.0), P = cg.attributes.position;
      for (let i = 0; i < P.count; i++) {
        const x = P.getX(i), y = P.getY(i), z = P.getZ(i), u = (len / 2 - y) / len;   // 0 at the top … 1 at the ends
        const a = Math.atan2(x, z);
        let k = 1;
        if (style === "bob") k = 1 - 0.07 * Math.pow(u, 3);                                   // the ends curl in
        else k = 1 + 0.025 * Math.sin(u * 9 + a * 3) * u;                                     // soft waves
        P.setXYZ(i, x * k, y, z * k * (style === "long" ? 0.92 : 1));
      }
      cg.computeVertexNormals();
      const cyl = mesh(cg, mat, 0, 0.128 - len / 2, -0.01, HD); cyl.scale.set(0.98, 1, 1);
      /* a rim along the ends (no paper-thin edge) */
      const rimG = new THREE.TorusGeometry(r1 * (style === "bob" ? 0.93 : 1), 0.006, 8, 56, Math.PI * 2 - 2.0);
      const rimM = mesh(rimG, mat, 0, 0.128 - len, -0.01, HD, false); rimM.rotation.set(Math.PI / 2, 0, Math.PI / 2 + 1.0); rimM.scale.set(0.98, style === "long" ? 0.92 : 1, 1);
    }
    if (style === "bun") {
      const cg = new THREE.CylinderGeometry(0.111, 0.113, 0.05, 48, 1, true, 1.15, Math.PI * 2 - 2.3);
      mesh(cg, mat, 0, 0.105, -0.008, HD);
      mesh(new THREE.SphereGeometry(0.05, 28, 20), mat, 0, 0.2, -0.085, HD).scale.set(1, 0.86, 0.9);
    }
  }
  function partyHat(HD, a, b, tilt = -0.18) {
    const G = new THREE.Group(); G.position.set(0.012, 0.212, -0.01); G.rotation.set(-0.14, 0, tilt); HD.add(G);
    mesh(new THREE.ConeGeometry(0.06, 0.17, 48, 1, true), new THREE.MeshStandardMaterial({ map: hatTex(a, b), roughness: 0.6, side: THREE.DoubleSide }), 0, 0.085, 0, G);
    mesh(new THREE.SphereGeometry(0.017, 16, 12), new THREE.MeshStandardMaterial({ color: 0xf6efe2, roughness: 0.95, bumpMap: fuzz, bumpScale: 2 }), 0, 0.172, 0, G);
    mesh(new THREE.TorusGeometry(0.059, 0.004, 8, 48), MP.gold, 0, 0.002, 0, G).rotation.x = Math.PI / 2;
    return G;
  }
  function crown(HD) {
    const G = new THREE.Group(); G.position.set(0, 0.222, -0.008); G.rotation.set(-0.16, 0, 0.07); HD.add(G);
    mesh(new THREE.CylinderGeometry(0.079, 0.085, 0.052, 64, 1, true), crownMat, 0, 0, 0, G);
    for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * Math.PI * 2; mesh(new THREE.SphereGeometry(0.006, 10, 8), MP.pearl, Math.sin(a) * 0.081, 0.028, Math.cos(a) * 0.081, G, false); }
    return G;
  }

  /* ---------- a person: SEATED (hips on a chair at o.sit), facing +z in his own frame; or a portrait bust ---------- */
  const L0 = 0.2, LUP = 0.29, LFO = 0.27;
  function ik(sh, wr, pole) {
    const D = new THREE.Vector3().subVectors(wr, sh), d = Math.min(D.length(), LUP + LFO - 0.002), dir = D.normalize();
    const a = (LUP * LUP - LFO * LFO + d * d) / (2 * d), h = Math.sqrt(Math.max(0, LUP * LUP - a * a));
    const pd = new THREE.Vector3().subVectors(pole, sh); pd.addScaledVector(dir, -pd.dot(dir)).normalize();
    return { el: sh.clone().addScaledVector(dir, a).addScaledVector(pd, h), wr: sh.clone().addScaledVector(dir, d) };
  }
  const _q = new THREE.Quaternion();
  function makePerson(o) {
    const P = { o };
    const G = new THREE.Group(); G.position.set(o.x || 0, 0, o.z || 0); G.rotation.y = o.ry || 0; G.scale.setScalar(o.scale || 1); o.parent.add(G); P.G = G;
    const SK = o.skinMat || skinMat(o.skin || 0xc99a80), top = o.top, pants = o.pants || cloth(0x2b2f38), fem = !!o.fem, sit = o.sit ?? 0.47;
    P.SK = SK;
    if (!o.bust && o.stand) {
      /* 37 frizura: STANDING (sit = the hip height): straight legs, a slight knee, the feet under the hips; or a long skirt */
      P.legs = new THREE.Group(); G.add(P.legs);
      if (o.skirt) {
        const sk = new THREE.LatheGeometry([[0.15, sit + 0.16], [0.17, sit + 0.05], [0.21, sit - 0.25], [0.27, sit * 0.4], [0.34, 0.06], [0.355, 0.0]].map(([r, y]) => new THREE.Vector2(r, y)).reverse(), 64);
        const Pp = sk.attributes.position; for (let i = 0; i < Pp.count; i++) { const x = Pp.getX(i), z = Pp.getZ(i), y = Pp.getY(i), a = Math.atan2(x, z), k = 1 + 0.035 * Math.sin(a * 11) * (1 - y / (sit + 0.16)); Pp.setXYZ(i, x * k, y, z * k * 0.86); }
        sk.computeVertexNormals(); const m = mesh(sk, o.skirt, 0, 0, 0, P.legs); m.material.side = THREE.DoubleSide;
      } else {
        /* dijaspora: each leg = a hip pivot (the thigh) + a knee pivot (the shin + the foot), so it can WALK (P.walk) */
        P.legJ = [];
        [-1, 1].forEach((s) => {
          const hip = v3(s * 0.095, sit + 0.02, 0.0), knee = v3(s * 0.1, sit * 0.52, 0.018), ank = v3(s * 0.105, 0.09, -0.004);
          const HJ = new THREE.Group(); HJ.position.copy(hip); P.legs.add(HJ);
          capsuleBetween(v3(0, 0, 0), knee.clone().sub(hip), fem ? 0.064 : 0.072, pants, HJ);
          const KJ = new THREE.Group(); KJ.position.copy(knee.clone().sub(hip)); HJ.add(KJ);
          capsuleBetween(v3(0, 0, 0), ank.clone().sub(knee), fem ? 0.048 : 0.056, o.shins || pants, KJ);
          const ft = ank.clone().sub(knee);
          mesh(rbox(fem ? 0.085 : 0.1, 0.075, fem ? 0.22 : 0.26, 0.03), o.shoe || MP.shoe, ft.x, 0.042 - ank.y + ft.y, ft.z + 0.055, KJ);
          P.legJ.push({ HJ, KJ });
        });
        mesh(rbox(fem ? 0.34 : 0.36, 0.17, 0.3, 0.075), pants, 0, sit + 0.07, 0.0, P.legs);
      }
    }
    if (!o.bust && !o.stand) {
      [-1, 1].forEach((s) => {
        const hip = v3(s * 0.1, sit + 0.06, 0.02), knee = v3(s * 0.115, sit + 0.07, 0.43), ank = v3(s * 0.125, 0.09, 0.47);
        capsuleBetween(hip, knee, fem ? 0.066 : 0.072, pants, G); capsuleBetween(knee, ank, fem ? 0.05 : 0.058, o.shins || pants, G);
        mesh(rbox(fem ? 0.085 : 0.1, 0.075, fem ? 0.22 : 0.25, 0.03), o.shoe || MP.shoe, ank.x, 0.042, ank.z + 0.06, G);
      });
      mesh(rbox(fem ? 0.34 : 0.36, 0.17, 0.32, 0.075), pants, 0, sit + 0.07, 0.0, G);
    }
    const TOR = new THREE.Group(); TOR.position.set(0, sit + 0.08, 0); G.add(TOR); P.TOR = TOR;
    const body = mesh(new THREE.CapsuleGeometry(0.165, 0.3, 12, 28), top, 0, 0.27, 0, TOR); body.scale.set(fem ? 0.98 : 1.12, 1, fem ? 0.8 : 0.78);
    const ZF = 0.165 * (fem ? 0.8 : 0.78);   // the chest's front
    if (o.collar) [-1, 1].forEach((sd) => { const cl = mesh(rbox(0.065, 0.048, 0.012, 0.005), o.collarMat || top, sd * 0.042, 0.52, 0.075, TOR); cl.rotation.set(-0.55, 0, sd * 0.55); });
    if (o.hood) { const hd = mesh(new THREE.TorusGeometry(0.085, 0.032, 12, 32), top, 0, 0.5, -0.03, TOR); hd.rotation.x = Math.PI / 2 - 0.3; hd.scale.set(1.15, 1, 1);
      [-1, 1].forEach((sd) => mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.13, 6), new THREE.MeshStandardMaterial({ color: 0xf2efe6, roughness: 0.8 }), sd * 0.03, 0.42, ZF + 0.008, TOR, false)); }
    if (o.blouse) mesh(rbox(0.085, 0.33, 0.02, 0.008), o.blouse, 0, 0.31, ZF - 0.006, TOR);   // an open cardigan over a blouse
    if (o.vneck) { const vn = mesh(new THREE.SphereGeometry(0.045, 20, 14), SK, 0, 0.5, ZF - 0.022, TOR, false); vn.scale.set(0.85, 1.05, 0.3); }
    if (o.necklace) for (let k = 0; k < 17; k++) {
      const u = k / 16 * 2 - 1, th = u * 1.25, y = 0.485 + 0.055 * (1 - Math.cos(th)) / (1 - Math.cos(1.25));
      mesh(new THREE.SphereGeometry(0.0085, 12, 10), MP.pearl, Math.sin(th) * 0.088, y, Math.cos(th) * (ZF - 0.008) + 0.004, TOR, false);
    }
    /* 37 frizura: a barber's apron (a front panel from the chest to mid-thigh + a neck strap + waist ties) */
    if (o.apron) {
      /* a GRID that follows the body (an extruded flat cap would sink into the chest between its outline points) */
      const zFront = (x, y) => { const e = Math.sqrt(Math.max(0, 1 - (x / 0.205) ** 2)); const chest = ZF * e * 1.05, hip = 0.168 + 0.02 * (1 - (x / 0.2) ** 2);
        const top = y > 0.42 ? Math.sqrt(Math.max(0, 1 - ((y - 0.42) / 0.17) ** 2)) : 1;
        return (y > 0.05 ? chest * top : y > -0.12 ? lerp(hip, chest, (y + 0.12) / 0.17) : hip) + 0.009; };
      const hw = (y) => (y > 0.22 ? 0.085 + 0.115 * Math.pow(1 - (y - 0.22) / 0.28, 0.6) : 0.2);
      const NX = 14, NY = 36, pos = [], idx = [];
      for (let j = 0; j <= NY; j++) { const y = lerp(0.5, -0.4, j / NY), h = hw(y); for (let i = 0; i <= NX; i++) { const x = lerp(-h, h, i / NX); pos.push(x, y, zFront(x, y)); }
        if (j) for (let i = 0; i < NX; i++) { const p0 = (j - 1) * (NX + 1) + i, p1 = p0 + 1, q0 = j * (NX + 1) + i, q1 = q0 + 1; idx.push(p0, q0, p1, p1, q0, q1); } }
      const ag = new THREE.BufferGeometry(); ag.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); ag.setIndex(idx); ag.computeVertexNormals();
      o.apron.side = THREE.DoubleSide; mesh(ag, o.apron, 0, 0.0, 0, TOR);
      const st = mesh(new THREE.TorusGeometry(0.07, 0.006, 6, 24, Math.PI), o.apron, 0, 0.5, 0.02, TOR); st.rotation.x = -0.35;
    }
    /* 37 frizura: the groom's shirt front + bow tie under a suit jacket (o.shirtV = shirt material, o.bowtie = tie material) */
    if (o.shirtV) {
      /* everything sits ON the chest surface (the capsule: an ellipse in x/z, the top a sphere above y 0.42), so nothing floats */
      const RX = 0.165 * (fem ? 0.98 : 1.12), RZ = 0.165 * (fem ? 0.8 : 0.78);
      const zAt = (x, y) => { const dy = Math.max(0, y - 0.42), r = Math.sqrt(Math.max(0, 0.165 * 0.165 - dy * dy)) / 0.165; const e = Math.max(0, 1 - (x / (RX * r + 1e-4)) ** 2); return RZ * r * Math.sqrt(e); };
      const strip = (pts, mat, lift) => {   // pts: rows of [xL, xR, y] → a curved strip on the chest
        const pos = [], idx = []; const NX = 8;
        pts.forEach(([a, b, y], j) => { for (let i = 0; i <= NX; i++) { const x = lerp(a, b, i / NX); pos.push(x, y, zAt(x, y) + lift); } if (j) for (let i = 0; i < NX; i++) { const p0 = (j - 1) * (NX + 1) + i, p1 = p0 + 1, q0 = j * (NX + 1) + i, q1 = q0 + 1; idx.push(p0, q0, p1, p1, q0, q1); } });
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
        return mesh(g, mat, 0, 0, 0, TOR, false);
      };
      const rows = (f) => Array.from({ length: 13 }, (_, j) => f(0.54 - j * (0.54 - 0.24) / 12));
      const half = (y) => 0.075 * clamp((y - 0.24) / 0.3, 0, 1);
      strip(rows((y) => [-half(y), half(y), y]), o.shirtV, 0.002);
      const lap = cloth(0x10131a, "weave", 0.35); lap.side = THREE.DoubleSide;
      [-1, 1].forEach((sd) => strip(rows((y) => { const h = half(y); return sd < 0 ? [-h - 0.05 - 0.02 * clamp((y - 0.36) / 0.18, 0, 1), -h, y] : [h, h + 0.05 + 0.02 * clamp((y - 0.36) / 0.18, 0, 1), y]; }), lap, 0.004));
      const BY = 0.515, bz = zAt(0, BY) + 0.008;
      if (o.bowtie) { [-1, 1].forEach((sd) => { const w = mesh(new THREE.ConeGeometry(0.02, 0.045, 4), o.bowtie, sd * 0.022, BY, bz, TOR, false); w.rotation.set(0, 0, sd * Math.PI / 2); w.scale.set(1, 1, 0.4); });
        mesh(new THREE.SphereGeometry(0.008, 10, 8), o.bowtie, 0, BY, bz + 0.003, TOR, false); }
      if (o.flower) { const fx = -0.115, fy = 0.43, fz = zAt(fx, fy) + 0.01; mesh(new THREE.SphereGeometry(0.016, 14, 10), o.flower, fx, fy, fz, TOR, false).scale.set(1, 1, 0.55); mesh(new THREE.SphereGeometry(0.011, 10, 8), o.flower, fx + 0.01, fy + 0.009, fz + 0.006, TOR, false); }
    }
    P.neck = mesh(new THREE.CylinderGeometry(fem ? 0.04 : 0.048, fem ? 0.044 : 0.052, 0.1, 20), SK, 0, 0.56, 0.01, TOR);
    const HP = new THREE.Group(); HP.position.set(0, 0.6, 0.01); HP.scale.setScalar(o.headScale || 1); TOR.add(HP); P.HP = HP;
    const H = o.kenan ? makeHead(HP, { skin: SK, buzz: o.buzz }) : makeHeadClient(HP, Object.assign({ skin: SK }, o.head || {}));
    P.H = H;
    if (o.hairStyle) addHair(H, o.hairStyle, o.hairM);
    if (o.hat) P.hat = partyHat(H.HD, o.hat[0], o.hat[1], o.hat[2]);
    if (o.crown) P.crown = crown(H.HD);
    if (o.earrings) [-1, 1].forEach((sd) => { mesh(new THREE.SphereGeometry(0.0075, 12, 10), MP.gold, sd * 0.1, 0.07, 0.0, H.HD, false); });
    /* dijaspora: a knitted beanie (a shell over the skull + a folded cuff), a scarf (a thick soft ring round the neck + a hanging end) */
    if (o.beanie) {
      const bg = new THREE.SphereGeometry(0.118, 48, 24, 0, Math.PI * 2, 0, 1.45); bg.rotateX(-0.3);
      mesh(bg, o.beanie, 0, 0.118, -0.004, H.HD).scale.set(0.96, 1.05, 1.03);
      const cuff = mesh(new THREE.TorusGeometry(0.108, 0.018, 12, 48), o.beanie, 0, 0.14, -0.02, H.HD); cuff.rotation.x = Math.PI / 2 - 0.3; cuff.scale.set(1.0, 1.06, 1);
      if (o.pompom) mesh(new THREE.SphereGeometry(0.032, 16, 12), o.beanie, 0, 0.245, -0.03, H.HD);
    }
    if (o.scarf) {
      const sc = mesh(new THREE.TorusGeometry(0.066, 0.034, 14, 32), o.scarf, 0, 0.55, 0.01, TOR); sc.rotation.x = Math.PI / 2; sc.scale.set(1.15, 1.0, 0.9);
      const tail = mesh(rbox(0.06, 0.2, 0.022, 0.01), o.scarf, -0.05, 0.43, ZF + 0.01, TOR); tail.rotation.z = 0.08;
    }
    /* dijaspora: snow that piles up on the head + the shoulders (P.setSnow(k), 0 … 1) */
    if (o.snowMat) {
      const caps = [];
      const hg = new THREE.SphereGeometry(0.085, 32, 16, 0, Math.PI * 2, 0, 1.0); hg.translate(0, -0.085 * Math.cos(1.0), 0);   // the base ring at y 0
      const hy0 = 0.205 + ((o.head && o.head.hairLen) || 0) * 1.25;
      const hc = mesh(hg, o.snowMat, 0, hy0, -0.01, H.HD, false); caps.push([hc, 1]);
      [-1, 1].forEach((sd) => { const g = new THREE.SphereGeometry(0.13, 24, 12, 0, Math.PI * 2, 0, 0.85); g.translate(0, -0.13 * Math.cos(0.85), 0); const m = mesh(g, o.snowMat, sd * 0.125, 0.475, -0.01, TOR, false); caps.push([m, 0]); });
      P.setSnow = (k) => caps.forEach(([m, head]) => { m.visible = k > 0.02; if (head) m.scale.set(0.9 + 0.1 * k, 0.3 + 0.55 * k, 0.9 + 0.1 * k); else m.scale.set(0.7 + 0.35 * k, 0.25 + 0.5 * k, 0.7 + 0.3 * k); });
      P.setSnow(0);
    }
    /* 37 frizura: a bridal veil (soft tulle from the bun down her back, a gentle flare, see-through) */
    if (o.veil) {
      const vg = new THREE.CylinderGeometry(0.06, 0.22, 0.62, 48, 12, true, Math.PI * 0.62, Math.PI * 0.76), Pv = vg.attributes.position;
      for (let i = 0; i < Pv.count; i++) { const x = Pv.getX(i), y = Pv.getY(i), z = Pv.getZ(i), u = (0.31 - y) / 0.62, a = Math.atan2(x, z); const k = 1 + 0.05 * Math.sin(a * 9 + u * 3) * u; Pv.setXYZ(i, x * k, y, z * k - 0.05 * u * u); }
      vg.computeVertexNormals(); const vm = mesh(vg, o.veil, 0, -0.1, -0.06, H.HD, false); vm.renderOrder = 4;
      mesh(new THREE.TorusGeometry(0.05, 0.007, 8, 32), MP.pearl, 0, 0.215, -0.07, H.HD, false).rotation.x = -0.9;
    }
    const shX = fem ? 0.172 : 0.19;
    P.arms = [];
    if (!o.bust) P.arms = [-1, 1].map((s) => ({ s, up: mesh(new THREE.CapsuleGeometry(fem ? 0.045 : 0.052, L0, 8, 16), o.sleeve || top, 0, 0, 0, TOR),
      fo: mesh(new THREE.CapsuleGeometry(fem ? 0.035 : 0.04, L0, 8, 16), o.shortSleeve ? SK : (o.sleeve || top), 0, 0, 0, TOR),
      cuff: mesh(new THREE.CylinderGeometry(fem ? 0.045 : 0.055, fem ? 0.042 : 0.052, 0.08, 16), o.sleeve || top, 0, 0, 0, TOR),
      hand: makeHand(TOR, s, (fem ? 0.98 : 1.1) * (o.handScale || 1), SK) }));
    P.arms.forEach((A) => (A.cuff.visible = !!o.shortSleeve));
    /* the person's own frame → the world (points + directions) */
    P.L = (x, y, z) => G.localToWorld(v3(x, y, z)).toArray();
    P.D = (x, y, z) => v3(x, y, z).applyQuaternion(G.getWorldQuaternion(_q)).toArray();
    /* one arm from WORLD targets: wrist, pole (the elbow's direction), the fingers' forward + the back of the hand's up, the curl */
    P.armTo = (i, W) => {
      const A = P.arms[i]; if (!A) return;
      const sh = v3(A.s * shX, 0.45, 0), wr = TOR.worldToLocal(v3(...W.wr)), pole = TOR.worldToLocal(v3(...W.pole));
      const S = ik(sh, wr, pole);
      setLimb(A.up, sh, S.el, L0); setLimb(A.fo, S.el, S.wr, L0);
      const d = new THREE.Vector3().subVectors(S.wr, S.el).normalize();
      A.cuff.position.copy(S.el).addScaledVector(d, 0.04); A.cuff.quaternion.setFromUnitVectors(v3(0, 1, 0), d);
      const q = TOR.getWorldQuaternion(new THREE.Quaternion()).invert();
      let fwd = v3(...W.fwd).normalize().applyQuaternion(q);
      if (W.follow) fwd = fwd.lerp(d.clone(), W.follow).normalize();
      orientHand(A.hand, S.wr, fwd, v3(...W.up).applyQuaternion(q).normalize(), W.curl, W.grip ?? 0);
      if (W.thumb != null) { A.hand.TH.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(...W.thumb).normalize()); A.hand.T2.rotation.set(0.1, 0, 0); }
    };
    /* the same, the targets in the person's own (seated) frame */
    P.arm = (i, w) => P.armTo(i, { wr: P.L(...w.wr), pole: P.L(...w.pole), fwd: P.D(...w.fwd), up: P.D(...w.up), curl: w.curl, grip: w.grip, follow: w.follow, thumb: w.thumb });
    P.pose = (p = {}) => {
      TOR.rotation.set(p.lean || 0, p.twist || 0, p.side || 0);
      HP.rotation.set(p.pitch || 0, p.yaw || 0, p.tilt || 0);
      faceSet(H, p.lid ?? 1, p.brow || 0, p.mouth || 0, p.smile || 0, p.ex || 0, p.ey || 0);
      G.updateMatrixWorld(true);
    };
    /* 37 frizura: hide / show an arm (under the barber's cape the arms are not drawn at all) */
    P.showArm = (i, on) => { const A = P.arms[i]; if (!A) return; A.up.visible = A.fo.visible = A.hand.Hd.visible = on; A.cuff.visible = on && !!o.shortSleeve; };
    /* dijaspora: a walk cycle (ph in cycles, amp 0 … 1): the thighs swing, the knee bends on the back swing, the body bobs */
    P.walk = (ph, amp = 1) => { if (!P.legJ) return; const a = ph * Math.PI * 2;
      P.legJ.forEach((L, i) => { const sw = Math.sin(a + i * Math.PI); L.HJ.rotation.x = -0.42 * amp * sw; L.KJ.rotation.x = amp * (0.12 + 0.55 * Math.max(0, Math.sin(a + i * Math.PI - 1.2))); });
      P.legs.position.y = 0.012 * amp * Math.abs(Math.cos(a)); TOR.position.y = sit + 0.08 + 0.014 * amp * Math.abs(Math.cos(a)); };
    P.pose({});
    return P;
  }
  const makeBust = (o) => makePerson(Object.assign({ bust: true }, o));

  return { makePerson, makeBust, faceSet, blink, MP, skinMat, hairMat, cloth, capsuleBetween };
}
