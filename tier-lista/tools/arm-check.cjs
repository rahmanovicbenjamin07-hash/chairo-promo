/* every frame of the film: the joints of every arm drawn by drawArm / poseB (W2.ARMS). node tools/arm-check.cjs [jump=34]   (env PP, CHROME as in qa-snap.sh)
   out = how far the elbow is to the person's own outer side of the shoulder → hand line (units; a person is 432 high); a SIDE CHANGE = out changes sign.
   It is a FLIP when the elbow itself jumps with it; a natural one passes through a straight arm. Frames across a cut (set change or CUTS) are skipped. */
const path = require("path"), os = require("os"), pp = require(process.env.PP || os.homedir() + "/.npm/_npx/702923228c2ce1e6/node_modules/puppeteer-core"), J = +(process.argv[2] || 34);
(async () => {
  const b = await pp.launch({ executablePath: process.env.CHROME || os.homedir() + "/.cache/hyperframes/chrome/chrome-headless-shell/mac_arm-158.0.8127.107/chrome-headless-shell-mac-arm64/chrome-headless-shell", headless: "shell", args: ["--allow-file-access-from-files", "--disable-gpu"] });
  const p = await b.newPage(); p.on("pageerror", (e) => console.log("PAGEERROR", e.message));
  await p.goto("file://" + path.resolve(__dirname, "..") + "/index.html", { waitUntil: "load" }); await new Promise((r) => setTimeout(r, 1500));
  const F = await p.evaluate(() => { const o = [], n = Math.round(window.Z.T.total * 30); for (let i = 0; i < n; i++) { const W = window.W2; W.renderAt(i / 30); const A = JSON.parse(JSON.stringify(W.ARMS)); for (const k of ['kL', 'kB']) if (A[k] && ['S', 'E', 'H'].every((j) => { const x = W.proj(985, A[k][j][0], A[k][j][1], W.curC)[0]; return x < -60 || x > 1140; })) delete A[k]; o.push(A);   /* Kenan's arms only while they are in the frame */ } return { f: o, c: window.Z.T.cues }; });
  await b.close();
  const cuts = ["sh1", "st2", "sh2", "st3", "sh3", "st4", "sh4"].map((k) => F.c[k]), st = {}; let flips = 0, jumps = 0, sides = 0;
  const out = (a) => { const x = a.H[0] - a.S[0], y = a.H[1] - a.S[1], l = Math.hypot(x, y) || 1; return a.side * ((a.E[0] - a.S[0]) * y - (a.E[1] - a.S[1]) * x) / l; }, D = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1]);
  F.f.forEach((A, i) => { const t = i / 30; for (const k in A) { const a = A[k], s = (st[k] = st[k] || { frames: 0, minOut: 1e9, minEx: 1e9, maxE: 0, maxH: 0, tE: 0, tH: 0, len: [1e9, 0] }), o = out(a), ex = a.side * (a.E[0] - a.S[0]);
    s.frames++; s.minOut = Math.min(s.minOut, o); if (ex < s.minEx) { s.minEx = ex; s.tX = t; } const L = D(a.S, a.E) + D(a.E, a.H); s.len = [Math.min(s.len[0], L), Math.max(s.len[1], L)];
    const q = i && F.f[i - 1][k]; if (!q || cuts.some((c) => c > t - 1 / 30 && c <= t)) continue;
    const r = (w, j) => [w[j][0] - w.S[0], w[j][1] - w.S[1]], dE = D(r(a, "E"), r(q, "E")), dH = D(r(a, "H"), r(q, "H")), oq = out(q);
    if (dE > s.maxE) { s.maxE = dE; s.tE = t; } if (dH > s.maxH) { s.maxH = dH; s.tH = t; }
    if (o * oq < 0) { sides++; const bad = dE > 20;   /* the elbow itself must not leap; the hand may swing past it */ if (bad) flips++; console.log(`${bad ? "FLIP" : "through straight"} ${k} ${t.toFixed(2)} s  out ${oq.toFixed(1)} → ${o.toFixed(1)}  elbow moved ${dE.toFixed(1)}, hand ${dH.toFixed(1)}`); }
    if (dE > J || dH > J) { jumps++; console.log(`JUMP ${k} ${t.toFixed(2)} s  elbow ${dE.toFixed(1)}  hand ${dH.toFixed(1)}`); } } });
  console.table(Object.fromEntries(Object.entries(st).map(([k, s]) => [k, { frames: s.frames, "elbow out of line, min": +s.minOut.toFixed(1), "elbow outside shoulder, min": `${s.minEx.toFixed(1)} @${s.tX.toFixed(2)}`, "max elbow/frame": `${s.maxE.toFixed(1)} @${s.tE.toFixed(2)}`, "max hand/frame": `${s.maxH.toFixed(1)} @${s.tH.toFixed(2)}`, "arm length": s.len.map((v) => v.toFixed(0)).join("–") }])));
  console.log(`${F.f.length} frames, ${sides} side changes, ${flips} flips, ${jumps} jumps over ${J} units/frame`);
})();
