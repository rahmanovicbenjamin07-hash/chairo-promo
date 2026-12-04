window.__plCamQA = (t, d) => { const { THREE, V, robbers } = d; const P = robbers[2].P; const q = P.torso.getWorldQuaternion(new THREE.Quaternion());
  const f = V(0, 0, 1).applyQuaternion(q); f.y = 0; f.normalize(); const r = V(f.z, 0, -f.x);
  const tg = P.torso.localToWorld(V(0, 0.54, 0)); const ang = 3.0, el = 0.35, dist = 1.0;
  const dir = f.clone().multiplyScalar(Math.cos(ang)).add(r.clone().multiplyScalar(Math.sin(ang))).multiplyScalar(Math.cos(el)).add(V(0, Math.sin(el), 0));
  robbers.forEach((R, j) => { if (j !== 2) { R.P.root.visible = false; [R.P.arms, R.P.legs].forEach((L) => L.forEach((a) => Object.values(a).forEach((o) => { if (o && o.isObject3D) o.visible = false; }))); R.dryer.visible = false; R.hold.hand.visible = false; R.phone.g.visible = false; } });
  return { pos: tg.clone().add(dir.multiplyScalar(dist)), look: tg, fov: 40, ap: 0.2 }; };
