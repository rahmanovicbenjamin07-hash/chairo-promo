window.__plCamQA = (t, d) => { const { THREE, V, KEN } = d; const P = KEN; KEN.head.visible = true; const q = P.torso.getWorldQuaternion(new THREE.Quaternion());
  const f = V(0, 0, 1).applyQuaternion(q); f.y = 0; f.normalize(); const r = V(f.z, 0, -f.x);
  const tg = P.torso.localToWorld(V(0, 0.4, 0)); const ang = 0.35, el = 0.12, dist = 1.5;
  const dir = f.clone().multiplyScalar(Math.cos(ang)).add(r.clone().multiplyScalar(Math.sin(ang))).multiplyScalar(Math.cos(el)).add(V(0, Math.sin(el), 0));
  return { pos: tg.clone().add(dir.multiplyScalar(dist)), look: tg, fov: 40, ap: 0.2 }; };
