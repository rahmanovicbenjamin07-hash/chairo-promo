/* tools/safe.cjs: how near the sides every speech bubble comes. Per bubble (its text) the outermost x of the shape and of the words over all its frames, tail / spikes included.
   Owner, 2026-12-31: "too to the right will clip on socials". Safe = x 120 … 940. node tools/safe.cjs */
const os = require("os").homedir(), pp = require(os + "/.npm/_npx/702923228c2ce1e6/node_modules/puppeteer-core"), path = require("path"), A = 120, B = 940;
(async () => {
  const b = await pp.launch({ executablePath: os + "/.cache/hyperframes/chrome/chrome-headless-shell/mac_arm-158.0.8127.107/chrome-headless-shell-mac-arm64/chrome-headless-shell", headless: "shell", protocolTimeout: 600000, args: ["--allow-file-access-from-files", "--disable-gpu"] });
  const p = await b.newPage(); p.on("pageerror", (e) => console.log("ERR", e.message)); await p.setViewport({ width: 1080, height: 1920 }); await p.goto("file://" + path.resolve(__dirname, "../index.html"));
  await p.evaluate(() => Promise.all(Object.values((window.__hf && window.__hf.buildReady) || {})));
  const R = await p.evaluate(() => { const o = {}, n = Math.round(window.Z.T.real * 30);
    for (let i = 0; i < n; i++) { const t = i / 30; window.__timelines.main.seek(t, false); window.dispatchEvent(new CustomEvent("hf-seek", { detail: { time: t } }));
      for (const s of ["", "B"]) { const g = document.getElementById("bubG" + s); if (!g || g.getAttribute("opacity") === "0") continue; const T = [0, 1, 2].map((j) => document.getElementById(`bubT${s}${j}`)).filter((e) => e && e.textContent), key = T.map((e) => e.textContent).join(" / "), r = document.getElementById("bubP" + s).getBoundingClientRect(), w = T.map((e) => e.getBoundingClientRect());
        const q = (o[key] = o[key] || { a: t, l: 9e9, r: -9e9, wl: 9e9, wr: -9e9, top: 9e9, bot: -9e9 }); q.b = t; q.l = Math.min(q.l, r.left); q.r = Math.max(q.r, r.right); q.wl = Math.min(q.wl, ...w.map((v) => v.left)); q.wr = Math.max(q.wr, ...w.map((v) => v.right)); q.top = Math.min(q.top, r.top); q.bot = Math.max(q.bot, r.bottom); } } return o; });
  let bad = 0; for (const k in R) { const q = R[k], f = q.l < A || q.r > B; bad += f; console.log(`${f ? "OUT" : "ok "} ${q.a.toFixed(2)}-${q.b.toFixed(2)}  shape ${q.l.toFixed(0)}…${q.r.toFixed(0)}  words ${q.wl.toFixed(0)}…${q.wr.toFixed(0)}  y ${q.top.toFixed(0)}…${q.bot.toFixed(0)}  ${k}`); }
  console.log(bad + " outside x " + A + "…" + B); await b.close();
})();
