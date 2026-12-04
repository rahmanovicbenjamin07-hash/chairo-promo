window.__plCamQA = (t, d) => { const { THREE, V, robbers } = d; const P = robbers[0].P; const q = P.torso.getWorldQuaternion(new THREE.Quaternion());
  const f = V(0, 0, 1).applyQuaternion(q); f.y = 0; f.normalize(); const r = V(f.z, 0, -f.x);
  const tg = P.torso.localToWorld(V(0, 0.5, 0)); const ang = 2.5, el = 0.35, dist = 0.8;
  const dir = f.clone().multiplyScalar(Math.cos(ang)).add(r.clone().multiplyScalar(Math.sin(ang))).multiplyScalar(Math.cos(el)).add(V(0, Math.sin(el), 0));
  robbers.forEach((R, i) => { if (i !== 0) { R.P.root.visible = false; [R.P.arms, R.P.legs].forEach((L) => L.forEach((a) => Object.values(a).forEach((o) => { if (o && o.isObject3D) o.visible = false; }))); R.dryer.visible = false; } });
  return { pos: tg.clone().add(dir.multiplyScalar(dist)), look: tg, fov: 40, ap: 0.2 }; };
